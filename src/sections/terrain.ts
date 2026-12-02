// Draws the relief image draped over its heightmap with plain WebGL, and holds the matching projection for the pins.
import { india } from "../content/india";

const PAD_X = 40, PAD_TOP = 100, PAD_BOTTOM = 30;
export const PEAK = 105; // height of an 8000 m summit in map pixels; heavily exaggerated so relief is visible
export const VIEW = { w: india.width + PAD_X * 2, h: india.height + PAD_TOP + PAD_BOTTOM };
const OFFSET = (PAD_TOP - PAD_BOTTOM) / 2;

export type Camera = { pitch: number; roll: number; rise: number };
export const FLAT: Camera = { pitch: 0, roll: 0, rise: 0 };
export const REST: Camera = { pitch: 0.42, roll: 0, rise: 1 };

/** Orthographic view of a point at relief pixel (u, v) and height z, in viewBox units. Mirrors the vertex shader. */
export function view(u: number, v: number, z: number, { pitch, roll, rise }: Camera) {
  const x = u - india.width / 2, y = india.height / 2 - v, h = z * rise;
  const x1 = x * Math.cos(roll) + h * Math.sin(roll), z1 = h * Math.cos(roll) - x * Math.sin(roll);
  return [x1 + VIEW.w / 2, VIEW.h / 2 - (y * Math.cos(pitch) + z1 * Math.sin(pitch) - OFFSET)] as const;
}

export const lift = (byte: number) => (byte / 255) ** 0.75 * PEAK;

const VERTEX = `
attribute vec3 a;
uniform vec2 size, box;
uniform float off, pitch, roll, rise;
varying vec2 uv;
void main() {
  uv = a.xy / size;
  float x = a.x - size.x / 2.0, y = size.y / 2.0 - a.y, h = a.z * rise;
  float x1 = x * cos(roll) + h * sin(roll), z1 = h * cos(roll) - x * sin(roll);
  float depth = z1 * cos(pitch) - y * sin(pitch);
  gl_Position = vec4(x1 / (box.x / 2.0), (y * cos(pitch) + z1 * sin(pitch) - off) / (box.y / 2.0), -depth / 1000.0, 1.0);
}`;
const FRAGMENT = `
precision mediump float;
uniform sampler2D map;
varying vec2 uv;
void main() {
  vec4 c = texture2D(map, uv);
  if (c.a < 0.5) discard;
  gl_FragColor = vec4(c.rgb, 1.0);
}`;

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

/** Returns null when WebGL or an asset is unavailable, so the flat image simply stays. */
export async function createTerrain(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl");
  if (!gl || !gl.getExtension("OES_element_index_uint")) return null;
  const [relief, heights] = await Promise.all([load("/images/india-relief.webp"), load("/images/india-height.png")]);
  const { width: W, height: H } = india;
  const reader = Object.assign(document.createElement("canvas"), { width: W, height: H }).getContext("2d");
  if (!reader) return null;
  reader.drawImage(heights, 0, 0);
  const pixels = reader.getImageData(0, 0, W, H).data;
  const heightAt = (u: number, v: number) => lift(pixels[(Math.min(H - 1, Math.round(v)) * W + Math.min(W - 1, Math.round(u))) * 4]);

  const STEP = 2;
  const cols = Math.floor(W / STEP) + 1, rows = Math.floor(H / STEP) + 1;
  const points = new Float32Array(cols * rows * 3);
  const index = new Uint32Array((cols - 1) * (rows - 1) * 6);
  for (let r = 0, p = 0; r < rows; r++) for (let c = 0; c < cols; c++) points.set([c * STEP, r * STEP, heightAt(c * STEP, r * STEP)], 3 * p++);
  for (let r = 0, k = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++, k += 6) {
      const a = r * cols + c, b = a + cols;
      index.set([a, b, a + 1, a + 1, b, b + 1], k);
    }
  }

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, relief);
  // The image is not a power of two, so WebGL 1 needs clamping and no mipmaps.
  for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, key, value);
  gl.enable(gl.DEPTH_TEST);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform2f(uniform("size"), W, H);
  gl.uniform2f(uniform("box"), VIEW.w, VIEW.h);
  gl.uniform1f(uniform("off"), OFFSET);
  const [pitch, roll, rise] = ["pitch", "roll", "rise"].map(uniform);

  return {
    heightAt,
    draw(camera: Camera) {
      const scale = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
      gl.viewport(0, 0, w, h);
      gl.uniform1f(pitch, camera.pitch);
      gl.uniform1f(roll, camera.roll);
      gl.uniform1f(rise, camera.rise);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);
    },
  };
}

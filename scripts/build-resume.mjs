// `npm run resume` writes scripts/resume.html from the site content; print it to public/documents/resume.pdf.
import { writeFileSync } from "node:fs";
import { certifications, education, experience, profile, projects, recognition, skills } from "../src/content/profile.ts";

const phone = "+91 8792083160";
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const li = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const html = `<!doctype html><meta charset="utf-8"><title>${profile.name} résumé</title><style>
@page{size:A4;margin:13mm 15mm}body{font:9.4pt/1.38 "Liberation Sans",Arial,sans-serif;color:#14213D;margin:0}
h1{font-size:20pt;margin:0}h2{font-size:11pt;color:#2547D0;border-bottom:1px solid #D3DAE8;margin:9pt 0 5pt;padding-bottom:2pt}
h3{font-size:9.8pt;margin:6pt 0 0;display:flex;justify-content:space-between;gap:10pt}h3 span{font-weight:normal;color:#4A5673;white-space:nowrap}
p{margin:2pt 0}ul{margin:2pt 0;padding-left:13pt}a{color:inherit;text-decoration:none}</style>
<h1>${profile.name}</h1><p><b>${profile.role}, Frontend</b></p>
<p>${profile.email} | ${phone} | ${profile.location} | <a href="${profile.url}">ritik.cc</a> | <a href="https://www.linkedin.com/in/ritikjaiswal75/">linkedin.com/in/ritikjaiswal75</a> | <a href="https://github.com/RitikJaiswal75">github.com/RitikJaiswal75</a></p>
<h2>Experience</h2>${experience.map((j) => `<h3>${esc(j.title)}, ${esc(j.org)}<span>${j.period}</span></h3>${li(j.points)}`).join("")}
<h2>Projects</h2>${projects.map((p) => `<p><b><a href="${p.links[0].href}">${p.name}</a></b>: ${esc(p.description)} <i>${p.stack.join(", ")}.</i></p>`).join("")}
<h2>Skills</h2>${skills.map((g) => `<p><b>${g.label}:</b> ${g.items.join(", ")}</p>`).join("")}
<h2>Recognition</h2>${li(recognition.map((r) => `${r.title}: ${r.text}`))}
<h2>Education</h2><h3>${education.degree}, ${education.school}<span>${education.period}</span></h3><p>GPA ${education.gpa}</p>
<h2>Certifications</h2><p>${certifications.slice(0, 4).map(esc).join("; ")}</p>`;
writeFileSync(new URL("./resume.html", import.meta.url), html);

type Page = { canonical: string; title: string; description: string };
export const home: Page;
export const system: Page;
export const fillMeta: (html: string, page: Page) => string;

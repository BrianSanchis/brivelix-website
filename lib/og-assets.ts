import { readFile } from "node:fs/promises";
import { join } from "node:path";

const read = (file: string) => readFile(join(process.cwd(), "public", file), "base64");

export const logoSrc = `data:image/svg+xml;base64,${await read("brivelix-mark.svg")}`;
export const gradientSrc = `data:image/jpeg;base64,${await read("gradient.jpg")}`;

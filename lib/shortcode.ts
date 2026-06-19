import { customAlphabet } from "nanoid";

// URL-safe, unambiguous alphabet (no look-alike chars like 0/O, 1/l/I).
const alphabet = "23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";

// 7 chars from a 55-char alphabet -> ~1.5 trillion combinations.
export const generateShortCode = customAlphabet(alphabet, 7);

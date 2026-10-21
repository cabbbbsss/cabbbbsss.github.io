import { existsSync } from 'node:fs';

/** Returns the public path if the file exists in /public, so missing images simply don't render. */
export const asset = (path: string) => (existsSync(`public${path}`) ? path : undefined);

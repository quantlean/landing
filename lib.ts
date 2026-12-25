/** Prefix a public asset path with the configured base path (needed for plain <img> under GitHub project pages). */
export const withBase = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/* Type declarations for CSS imports */
declare module '*.css' {
  export {};
}

declare module '*.css?module' {
  export const [key, string]: string;
}

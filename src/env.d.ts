/// <reference types="astro/client" />
/// <reference types="@cloudflare/workers-types" />

declare module "*?raw" {
  const content: string;
  export default content;
}

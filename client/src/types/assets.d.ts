// Type declarations for image imports with uppercase extensions
// (vite/client only covers lowercase extensions like .jpg/.png)
declare module "*.JPG" {
  const src: string;
  export default src;
}
declare module "*.JPEG" {
  const src: string;
  export default src;
}
declare module "*.PNG" {
  const src: string;
  export default src;
}
declare module "*.WEBP" {
  const src: string;
  export default src;
}

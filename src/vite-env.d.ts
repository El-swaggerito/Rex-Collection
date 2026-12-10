/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_EMAILJS_SERVICE_ID: string;
  readonly VITE_EMAILJS_TEMPLATE_ID: string;
  readonly VITE_EMAILJS_PUBLIC_KEY: string;

}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module 'virtual:rail-files' {
  /** File names (e.g. "rex-apex-tee.png") found in public/rail/ at build time. */
  const files: string[];
  export default files;
}

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PORTAL_BASE_URL: string
  readonly VITE_CAMPOS_MAIN_URL: string
  readonly VITE_PORTAL_OAUTH_CLIENT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.module.css' {
  const classes: { readonly [key: string]: string }
  export default classes
}

declare module '*.css' {
  const css: string
  export default css
}

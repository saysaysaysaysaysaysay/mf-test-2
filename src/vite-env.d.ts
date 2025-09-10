/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly APP_API_URL: string;
  readonly APP_AUTH_AUTHORITY: string;
  readonly APP_AUTH_CLIENT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

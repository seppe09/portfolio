/// <reference types="vite/client" />

declare const __AIF_ROOT__: string

interface ImportMetaEnv {
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_GITHUB_URL?: string
  readonly VITE_LINKEDIN_URL?: string
  readonly VITE_RESUME_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

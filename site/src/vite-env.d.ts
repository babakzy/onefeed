/// <reference types="vite/client" />

declare module 'virtual:docs-data' {
  export const docsData: Record<string, { title: string; html: string }>
}

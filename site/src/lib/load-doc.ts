import { docsData } from 'virtual:docs-data'

import { isDocSlug } from './docs'

export function loadDoc(slug: string) {
  if (!isDocSlug(slug)) {
    return null
  }

  const doc = docsData[slug]
  if (!doc) {
    return null
  }

  return doc
}

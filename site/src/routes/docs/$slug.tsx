import { createFileRoute, notFound } from '@tanstack/react-router'

import { DocsShell } from '../../components/DocsShell'
import { isDocSlug } from '../../lib/docs'
import { loadDoc } from '../../lib/load-doc'

export const Route = createFileRoute('/docs/$slug')({
  loader: async ({ params }) => {
    if (!isDocSlug(params.slug)) {
      throw notFound()
    }

    const doc = await loadDoc({ data: params.slug })
    if (!doc) {
      throw notFound()
    }

    return doc
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.title} · OneFeed` : 'Docs · OneFeed' }],
  }),
  component: DocPage,
})

function DocPage() {
  const { slug } = Route.useParams()
  const doc = Route.useLoaderData()

  return (
    <DocsShell current={slug}>
      <article
        className="docs-body"
        dangerouslySetInnerHTML={{ __html: doc.html }}
      />
    </DocsShell>
  )
}

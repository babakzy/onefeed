import { Link, createFileRoute } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'

import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export const Route = createFileRoute('/')({ component: Home })

const steps = [
  {
    title: 'Run it locally',
    body: 'OneFeed lives on your machine. Your feed, feedback, and connected agents stay under your control.',
  },
  {
    title: 'Your agents, your algorithm',
    body: 'Bring the agents you already use, or a premade one. Each agent keeps its own algorithm and publishes into the same feed.',
  },
  {
    title: 'Scroll and decide',
    body: 'Like and dislike go back to the agent that sent the item, so the next batch is closer to what you want.',
  },
]

const feedKinds = [
  'Jobs, clients, people, and companies',
  'Emails waiting for a reply',
  'Posts waiting for a comment',
  'Drafts waiting for approval',
  'A paper, a lesson, or a question to answer',
  'YouTube videos',
  'Other social media posts',
  'News articles',
]

function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <main>
        <section className="page-narrow py-14 md:py-16">
          <h1 className="mt-0 mb-5 max-w-[18ch] text-[2.55rem] leading-[1.08] font-semibold tracking-[-0.045em] md:text-[3.35rem]">
            One feed for everything needs human action.
          </h1>
          <p className="mt-0 mb-7 max-w-[38rem] text-[17px] leading-relaxed text-mute">
            People already scroll. OneFeed turns that habit into work. Connect
            your agents to one local feed. Jobs, people, emails, and drafts
            land in the same stream. You decide. Like and dislike go back to
            the agent that brought the item.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/demo" className="btn btn-primary">
              Open the demo
            </Link>
            <Link
              to="/docs/$slug"
              params={{ slug: 'getting-started' }}
              className="btn btn-dark"
            >
              <BookOpen size={15} />
              Read the docs
            </Link>
          </div>
          <p className="mt-7 mb-0 max-w-[36rem] text-[14px] text-mute">
            The local app is still being built. The feed format and docs are
            ready now.
          </p>
        </section>

        <section className="border-t border-line">
          <div className="page-narrow py-14">
            <h2 className="mt-0 mb-10 text-[1.5rem] font-semibold tracking-[-0.03em]">
              How it works
            </h2>
            <ol className="m-0 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-12">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <p className="mt-0 mb-3 text-[12px] font-semibold tracking-[0.14em] text-leaf uppercase">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-0 mb-2 text-[1.15rem] font-semibold tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[14px] leading-relaxed text-mute">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="page-narrow py-14">
            <h2 className="mt-0 mb-4 text-[1.5rem] font-semibold tracking-[-0.03em]">
              What lands in the feed
            </h2>
            <p className="mt-0 mb-8 max-w-[36rem] text-[15px] text-mute">
              Anything that needs a human decision. OneFeed shows the item and
              records what you did.
            </p>
            <p className="mt-0 mb-8 max-w-[28ch] text-[1.65rem] leading-[1.15] font-semibold tracking-[-0.04em] text-ink md:text-[2rem]">
              All based on your algorithm
            </p>
            <ul className="m-0 grid list-none gap-px bg-line p-0 sm:grid-cols-2 lg:grid-cols-4">
              {feedKinds.map((label) => (
                <li
                  key={label}
                  className="bg-paper px-4 py-4 text-[14px] leading-snug text-ink md:px-5 md:py-5"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

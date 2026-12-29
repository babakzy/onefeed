import { Link, createFileRoute } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'

import { AlgorithmBento } from '../components/AlgorithmBento'
import { HeroConnect } from '../components/HeroConnect'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export const Route = createFileRoute('/')({ component: Home })

const steps = [
  {
    title: 'Run It Locally',
    body: 'OneFeed lives on your machine. Your interface, decisions, and connected agents stay under your control.',
  },
  {
    title: 'Your Agents, Your Algorithm',
    body: 'Bring the agents you already use, or a premade one. Each agent keeps its own algorithm and publishes into the same interface.',
  },
  {
    title: 'Scroll and Decide',
    body: 'Your decision goes back to the agent that sent the task, so it can continue the work.',
  },
]

function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <main>
        <section className="page py-12 md:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
            <div>
              <h1 className="mt-0 mb-5 max-w-[16ch] text-[2.55rem] leading-[1.08] font-semibold tracking-[-0.045em] text-heading md:text-[3.35rem]">
                One Interface for Everything Needs Human Action.
              </h1>
              <p className="mt-0 mb-7 max-w-[38rem] text-[17px] leading-relaxed text-mute">
                People already scroll. OneFeed turns that habit into work. Connect
                your agents to one local interface. Jobs, people, emails, and drafts
                land in the same stream. You decide. The decision goes back to
                the agent that brought the task.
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
            </div>
            <HeroConnect />
          </div>
        </section>

        <section className="border-t border-line">
          <div className="page py-14">
            <h2 className="mt-0 mb-4 text-[1.5rem] font-semibold tracking-[-0.03em] text-heading">
              All Based on Your Algorithm
            </h2>
            <p className="mt-0 mb-8 max-w-[36rem] text-[15px] text-mute">
              Anything that needs a human decision. OneFeed shows the item and
              records what you did.
            </p>
            <AlgorithmBento />
          </div>
        </section>

        <section className="border-t border-line">
          <div className="page py-14">
            <h2 className="mt-0 mb-10 text-[1.5rem] font-semibold tracking-[-0.03em] text-heading">
              How It Works
            </h2>
            <ol className="m-0 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-12">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <p className="mt-0 mb-3 text-[12px] font-semibold tracking-[0.14em] text-leaf uppercase">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-0 mb-2 text-[1.15rem] font-semibold tracking-[-0.03em] text-heading">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[14px] leading-relaxed text-mute">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

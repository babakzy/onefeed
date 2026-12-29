import {
  Bookmark,
  Check,
  ExternalLink,
  Play,
  X,
} from 'lucide-react'
import { useState } from 'react'

import {
  itemKind,
  personAt,
  railBackground,
  type Company,
  type DemoItem,
  type InterfaceItem,
  type Person,
} from '../lib/feed'
import { Avatar, BarButton, Button, CompanyMark } from './ui'

function PersonName({ person }: { person: Person }) {
  const inner = (
    <>
      <Avatar src={person.avatarUrl} name={person.name} size={24} />
      <span className="font-semibold text-ink">{person.name}</span>
    </>
  )

  if (person.url) {
    return (
      <a
        href={person.url}
        className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap no-underline hover:underline hover:decoration-line underline-offset-[3px]"
        rel="noreferrer"
        target="_blank"
      >
        {inner}
      </a>
    )
  }

  return <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">{inner}</span>
}

function CompanyName({ company }: { company: Company }) {
  const inner = (
    <>
      <CompanyMark src={company.logoUrl} name={company.name} size={24} />
      <span className="font-semibold text-ink">{company.name}</span>
    </>
  )

  if (company.url) {
    return (
      <a
        href={company.url}
        className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap no-underline hover:underline hover:decoration-line underline-offset-[3px]"
        rel="noreferrer"
        target="_blank"
      >
        {inner}
      </a>
    )
  }

  return <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">{inner}</span>
}

function MediaPreview({ item }: { item: DemoItem }) {
  if (!item.media) return null

  const title = item.mediaTitle ?? item.sourceName
  const kindLabel = item.media === 'video' ? 'Video' : 'Image'

  return (
    <a
      href={item.sourceUrl}
      className="media-card mb-3 block overflow-hidden rounded-[10px] border border-line no-underline"
      rel="noreferrer"
      target="_blank"
    >
      <div className="relative aspect-[16/9] bg-wash">
        {item.mediaSrc ? (
          <img
            src={item.mediaSrc}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="media-preview h-full w-full" />
        )}
        {item.media === 'video' ? (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-strong/85 text-on-strong shadow-card">
              <Play size={18} fill="currentColor" />
            </span>
          </span>
        ) : null}
        {item.mediaLabel ? (
          <span className="absolute right-2.5 bottom-2.5 rounded-full bg-strong/90 px-2 py-0.5 text-[11px] font-semibold text-on-strong">
            {item.mediaLabel}
          </span>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-3 bg-surface px-3 py-2">
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-ink">{title}</span>
          <span className="block truncate text-[12px] text-faint">
            {kindLabel} · {item.sourceName}
          </span>
        </span>
        <ExternalLink size={14} className="shrink-0 text-faint" />
      </div>
    </a>
  )
}

export function InterfaceCard({
  item,
  saved = false,
  onSave,
  onSkip,
  onDone,
}: {
  item: InterfaceItem | DemoItem
  saved?: boolean
  onSave?: () => void
  onSkip?: () => void
  onDone?: () => void
}) {
  const demo = item as DemoItem
  const kind = itemKind(item)
  const [localSaved, setLocalSaved] = useState(false)
  const isSaved = onSave ? saved : localSaved
  const [reply, setReply] = useState(item.draft ?? '')
  const [expanded, setExpanded] = useState(false)
  const choices = item.choices ?? []

  return (
    <article className="flex border-b border-line bg-surface">
      <div
        className="flex w-9 shrink-0 items-start justify-center border-r border-line pt-[22px] md:w-10"
        style={{ background: railBackground(item.sourceBrandColor) }}
        title={item.sourceName}
      >
        <img
          src={item.sourceFaviconUrl}
          alt=""
          width={16}
          height={16}
          className="h-4 w-4 rounded-[3px] object-contain"
        />
      </div>
      <div className="min-w-0 flex-1 px-3.5 py-3.5 md:px-5 md:py-4">
        <div className="mb-2 flex items-start justify-between gap-4">
          <p className="m-0 min-w-0 text-[18px] leading-8 tracking-[-0.02em] md:text-[19px]">
            <span className="font-semibold text-ink">{item.action}</span>{' '}
            {item.sentence.map((part, index) => {
              if (part.type === 'text') {
                return (
                  <span key={index} className="text-mute">
                    {part.value}
                  </span>
                )
              }
              if (part.type === 'person') {
                const person = personAt(item, part.index)
                return person ? <PersonName key={index} person={person} /> : null
              }
              return item.company ? (
                <CompanyName key={index} company={item.company} />
              ) : null
            })}
          </p>
          <a
            href={item.sourceUrl}
            className="mt-1 inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-faint no-underline hover:text-leaf"
            rel="noreferrer"
            target="_blank"
          >
            Open
            <ExternalLink size={13} />
          </a>
        </div>

        {demo.summary ? (
          <p className="mt-0 mb-2.5 text-[13px] leading-5 text-mute">{demo.summary}</p>
        ) : null}

        {item.content ? (
          <p className="mt-0 mb-2.5 text-[13px] leading-5 text-mute">
            {expanded || item.content.length < 160
              ? item.content
              : `${item.content.slice(0, 160)}…`}
            {item.content.length >= 160 ? (
              <>
                {' '}
                <button
                  type="button"
                  className="border-0 bg-transparent p-0 text-[13px] font-semibold text-leaf"
                  onClick={() => setExpanded((value) => !value)}
                >
                  {expanded ? 'See less' : 'See more'}
                </button>
              </>
            ) : null}
          </p>
        ) : null}

        <MediaPreview item={demo} />

        {kind === 'reply' ? (
          <form
            className="mb-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (reply.trim()) onDone?.()
            }}
          >
            <label className="sr-only" htmlFor={`reply-${item.id}`}>
              Reply
            </label>
            <textarea
              id={`reply-${item.id}`}
              value={reply}
              onChange={(event) => setReply(event.target.value)}
              rows={3}
              placeholder="Write a reply"
              className="reply-field mb-2 w-full resize-y rounded-[8px] border border-line bg-paper px-3 py-2 text-[14px] leading-5 text-ink outline-none focus:border-leaf"
            />
            <Button type="submit" className="px-3.5 py-1.5 text-[13px]" disabled={!reply.trim()}>
              Send
            </Button>
          </form>
        ) : null}

        {kind === 'approve' ? (
          <div className="mb-3">
            {item.draft ? (
              <div className="draft-preview mb-2.5 rounded-[8px] border border-line bg-paper px-3 py-2.5">
                <p className="mt-0 mb-1 text-[11px] font-semibold tracking-[0.04em] text-faint uppercase">
                  Draft
                </p>
                <p className="m-0 text-[14px] leading-5 text-ink">{item.draft}</p>
              </div>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button className="px-3.5 py-1.5 text-[13px]" onClick={onDone}>
                <Check size={14} />
                Approve
              </Button>
              <Button
                variant="secondary"
                className="px-3.5 py-1.5 text-[13px]"
                onClick={onDone}
              >
                Reject
              </Button>
            </div>
          </div>
        ) : null}

        {kind === 'choose' && choices.length > 0 ? (
          <div className="mb-3 flex flex-wrap gap-2">
            {choices.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={onDone}
                className="rounded-full border-0 bg-wash px-3 py-1.5 text-[13px] font-semibold text-ink hover:bg-leaf-soft"
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}

        {kind === 'confirm' ? (
          <div className="mb-3">
            <Button className="px-3.5 py-1.5 text-[13px]" onClick={onDone}>
              <Check size={14} />
              Confirm
            </Button>
          </div>
        ) : null}

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="m-0 text-[12px] leading-4 text-faint">
            {demo.time ?? 'Sample'}
            {demo.agent ? ` · ${demo.agent}` : ''}
          </p>
          <div className="flex items-center gap-0.5">
            <BarButton
              label={isSaved ? 'Saved' : 'Save'}
              active={isSaved}
              onClick={() => {
                if (onSave) onSave()
                else setLocalSaved((value) => !value)
              }}
            >
              <Bookmark
                size={14}
                strokeWidth={1.8}
                fill={isSaved ? 'currentColor' : 'none'}
              />
            </BarButton>
            <BarButton label="Skip" onClick={onSkip ?? onDone}>
              <X size={14} strokeWidth={1.8} />
            </BarButton>
          </div>
        </div>
      </div>
    </article>
  )
}

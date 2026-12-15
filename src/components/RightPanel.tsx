'use client'

import clsx from 'clsx'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { create } from 'zustand'

import { ListIcon } from '@/components/icons/ListIcon'

/* ------------------------------------------------------------------ state */

const STORAGE_KEY = 'backend-atlas:right-panel'

interface RightPanelState {
  isOpen: boolean
  activePanel: string
  toggle: () => void
  setActivePanel: (id: string) => void
  hydrate: () => void
}

function save(state: Pick<RightPanelState, 'isOpen' | 'activePanel'>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage unavailable (private mode etc.): the panel still works
  }
}

export const useRightPanelStore = create<RightPanelState>()((set, get) => ({
  isOpen: true,
  activePanel: 'on-this-page',
  toggle: () => {
    set({ isOpen: !get().isOpen })
    save(get())
  },
  setActivePanel: (activePanel) => {
    set({ activePanel, isOpen: true })
    save(get())
  },
  hydrate: () => {
    try {
      let stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
      if (stored && typeof stored.isOpen === 'boolean') {
        set({
          isOpen: stored.isOpen,
          activePanel: panels.some((p) => p.id === stored.activePanel)
            ? stored.activePanel
            : panels[0].id,
        })
      }
    } catch {
      // ignore corrupt or unavailable storage
    }
  },
}))

/* ------------------------------------------------------- "On this page" */

interface TocItem {
  id: string
  title: string
  /** Heading level: 2 (##) to 6 (######). The page title (#) is not listed. */
  level: number
}

/** Offset from the top of the viewport at which a heading counts as "current". */
const ACTIVE_OFFSET = 120

function OnThisPage() {
  let pathname = usePathname()
  let [items, setItems] = useState<Array<TocItem>>([])
  let [activeId, setActiveId] = useState<string | null>(null)

  // Collect the page's headings after each navigation.
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      let headings = document.querySelectorAll<HTMLHeadingElement>(
        '#main-content :is(h2, h3, h4, h5, h6)[id]',
      )
      setItems(
        Array.from(headings).map((heading) => ({
          id: heading.id,
          title: heading.textContent?.trim() ?? '',
          level: Number(heading.tagName.slice(1)),
        })),
      )
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  // Highlight the heading of the section currently being read.
  useEffect(() => {
    if (items.length === 0) {
      setActiveId(null)
      return
    }

    function onScroll() {
      let current = items[0].id
      for (let item of items) {
        let element = document.getElementById(item.id)
        if (element && element.getBoundingClientRect().top <= ACTIVE_OFFSET) {
          current = item.id
        } else {
          break
        }
      }
      // At the very bottom, the last section is the current one.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        current = items[items.length - 1].id
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [items])

  if (items.length === 0) {
    return (
      <p className="px-4 text-sm text-zinc-500 dark:text-zinc-400">
        No sections on this page.
      </p>
    )
  }

  // Indent relative to the shallowest heading on the page, one step per level.
  let minLevel = Math.min(...items.map((item) => item.level))

  return (
    <ul
      role="list"
      className="space-y-0.5 border-l border-zinc-900/10 dark:border-white/10"
    >
      {items.map((item) => {
        let active = item.id === activeId
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              title={item.title}
              aria-current={active ? 'location' : undefined}
              style={{
                paddingLeft: `${1 + (item.level - minLevel) * 0.875}rem`,
              }}
              className={clsx(
                '-ml-px block truncate border-l py-1 pr-2 text-sm/6 transition-colors',
                active
                  ? 'border-zinc-900 font-semibold text-zinc-900 dark:border-white dark:text-white'
                  : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200',
              )}
            >
              {item.title}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/* ---------------------------------------------------------- panel registry */

/**
 * Tabs of the right-hand panel. "On this page" is the default.
 * To add a new tool later (e.g. "Your Links"), add an entry here.
 */
const panels: Array<{
  id: string
  title: string
  icon: React.ComponentType<{ className?: string }>
  Component: React.ComponentType
}> = [
  {
    id: 'on-this-page',
    title: 'On this page',
    icon: ListIcon,
    Component: OnThisPage,
  },
]

/* ------------------------------------------------------------------ panel */

export function PanelRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <rect
        x="2.75"
        y="3.75"
        width="14.5"
        height="12.5"
        rx="2"
        strokeWidth="1.5"
      />
      <path d="M12.25 4v12" strokeWidth="1.5" />
    </svg>
  )
}

/** Header button that opens/closes the right panel (wide screens only). */
export function RightPanelToggle() {
  let { isOpen, toggle } = useRightPanelStore()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isOpen}
      aria-label={isOpen ? 'Hide right panel' : 'Show right panel'}
      title={isOpen ? 'Hide right panel' : 'Show right panel'}
      className="hidden size-6 items-center justify-center rounded-md transition hover:bg-zinc-900/5 xl:flex dark:hover:bg-white/5"
    >
      <PanelRightIcon
        className={clsx(
          'size-5',
          isOpen ? 'stroke-emerald-500' : 'stroke-zinc-900 dark:stroke-white',
        )}
      />
    </button>
  )
}

export function RightPanel() {
  let { isOpen, activePanel, setActivePanel, toggle, hydrate } =
    useRightPanelStore()

  useEffect(() => {
    hydrate()
  }, [hydrate])

  let panel = panels.find((p) => p.id === activePanel) ?? panels[0]

  return (
    <aside
      aria-label="Page tools"
      className={clsx(
        'fixed top-14 right-0 bottom-0 z-20 hidden w-72 flex-col border-l border-zinc-900/10 bg-white transition-transform duration-200 xl:flex 2xl:w-80 dark:border-white/10 dark:bg-zinc-900',
        isOpen ? 'translate-x-0' : 'translate-x-full',
      )}
      inert={!isOpen}
    >
      <div className="flex flex-none items-center justify-between gap-2 px-6 pt-8 pb-4">
        <div role="tablist" className="flex min-w-0 items-center gap-3">
          {panels.map((p) => {
            let selected = p.id === panel.id
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={selected}
                title={p.title}
                onClick={() => setActivePanel(p.id)}
                className={clsx(
                  'flex items-center gap-2.5 text-sm font-medium transition-colors',
                  selected
                    ? 'text-zinc-700 dark:text-zinc-300'
                    : 'text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300',
                )}
              >
                <p.icon className="size-4 fill-none stroke-current" />
                {selected && p.title}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label="Hide right panel"
          title="Hide right panel"
          className="flex size-6 items-center justify-center rounded-md text-zinc-500 transition hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-white"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="size-4"
          >
            <path
              d="m6 4 4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div role="tabpanel" className="flex-auto overflow-y-auto px-6 pb-8">
        <panel.Component />
      </div>
    </aside>
  )
}

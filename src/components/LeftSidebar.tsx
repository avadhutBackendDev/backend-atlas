'use client'

import clsx from 'clsx'
import { create } from 'zustand'

const STORAGE_KEY = 'backend-atlas:left-sidebar'

interface LeftSidebarState {
  isOpen: boolean
  toggle: () => void
  hydrate: () => void
}

/** Open/closed state of the left navigation sidebar (large screens only). */
export const useLeftSidebarStore = create<LeftSidebarState>()((set, get) => ({
  isOpen: true,
  toggle: () => {
    set({ isOpen: !get().isOpen })
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ isOpen: get().isOpen }),
      )
    } catch {
      // storage unavailable: the toggle still works for this visit
    }
  },
  hydrate: () => {
    try {
      let stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
      if (stored && typeof stored.isOpen === 'boolean') {
        set({ isOpen: stored.isOpen })
      }
    } catch {
      // ignore corrupt or unavailable storage
    }
  },
}))

function PanelLeftIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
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
      <path d="M7.75 4v12" strokeWidth="1.5" />
    </svg>
  )
}

/** Header button that opens/closes the left sidebar (large screens only). */
export function LeftSidebarToggle() {
  let { isOpen, toggle } = useLeftSidebarStore()
  let label = isOpen ? 'Hide sidebar' : 'Show sidebar'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isOpen}
      aria-label={label}
      title={label}
      className="hidden size-6 flex-none items-center justify-center rounded-md transition hover:bg-zinc-900/5 lg:flex dark:hover:bg-white/5"
    >
      <PanelLeftIcon
        className={clsx(
          'size-5',
          isOpen ? 'stroke-emerald-500' : 'stroke-zinc-900 dark:stroke-white',
        )}
      />
    </button>
  )
}

'use client'

import clsx from 'clsx'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { useLeftSidebarStore } from '@/components/LeftSidebar'
import { Logo } from '@/components/Logo'
import { Navigation } from '@/components/Navigation'
import { RightPanel, useRightPanelStore } from '@/components/RightPanel'
import { SectionProvider, type Section } from '@/components/SectionProvider'

export function Layout({
  children,
  allSections,
}: {
  children: React.ReactNode
  allSections: Record<string, Array<Section>>
}) {
  let pathname = usePathname()
  let rightPanelOpen = useRightPanelStore((s) => s.isOpen)
  let { isOpen: sidebarOpen, hydrate: hydrateSidebar } = useLeftSidebarStore()

  useEffect(() => {
    hydrateSidebar()
  }, [hydrateSidebar])

  return (
    <SectionProvider sections={allSections[pathname] ?? []}>
      <div
        className={clsx(
          'h-full transition-[margin] duration-200',
          sidebarOpen && 'lg:ml-72 xl:ml-80',
        )}
      >
        <motion.header
          layoutScroll
          className="contents lg:pointer-events-none lg:fixed lg:inset-0 lg:z-40 lg:flex"
        >
          <div
            className={clsx(
              'contents lg:pointer-events-auto lg:block lg:w-72 lg:overflow-y-auto lg:border-r lg:border-zinc-900/10 lg:bg-white lg:px-6 lg:pt-4 lg:pb-8 lg:transition-transform lg:duration-200 xl:w-80 lg:dark:border-white/10 lg:dark:bg-zinc-900',
              !sidebarOpen && 'lg:-translate-x-full',
            )}
            inert={!sidebarOpen}
          >
            <div className="hidden lg:flex">
              <Link href="/" aria-label="Home">
                <Logo className="h-6" />
              </Link>
            </div>
            <Navigation className="hidden lg:mt-10 lg:block" />
          </div>
        </motion.header>
        <Header />
        <div
          className={clsx(
            'relative flex h-full flex-col px-4 pt-14 transition-[padding] duration-200 sm:px-6 lg:px-8',
            rightPanelOpen && 'xl:pr-80 2xl:pr-88',
          )}
        >
          <main id="main-content" className="flex-auto">
            {children}
          </main>
          <Footer />
        </div>
        <RightPanel />
      </div>
    </SectionProvider>
  )
}

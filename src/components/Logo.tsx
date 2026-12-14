import clsx from 'clsx'

export function Logo({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'span'>) {
  return (
    <span
      className={clsx('flex items-center gap-2 whitespace-nowrap', className)}
      {...props}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-auto">
        {/* Three stacked layers: app, service, data */}
        <path
          className="fill-emerald-400"
          d="M12 2 2 7l10 5 10-5-10-5Z"
        />
        <path
          className="fill-emerald-500/70"
          d="m2 12 10 5 10-5-2.4-1.2L12 14.6l-7.6-3.8L2 12Z"
        />
        <path
          className="fill-zinc-900 dark:fill-white"
          d="m2 17 10 5 10-5-2.4-1.2L12 19.6l-7.6-3.8L2 17Z"
        />
      </svg>
      <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
        Backend<span className="text-emerald-500"> Atlas</span>
      </span>
    </span>
  )
}

const headClass = 'flex items-center gap-2.5 border-b border-white/8 bg-white/[0.02] px-[15px] py-3'

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 10V7a4 4 0 0 0-8 0v3m-1 0h10a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z"
      />
    </svg>
  )
}

export default function WindowHead({
  title,
  withLock = false
}: {
  title: string
  withLock?: boolean
}) {
  return (
    <div className={headClass}>
      {withLock ? (
        <span className="shrink-0 text-zinc-500">
          <LockIcon />
        </span>
      ) : (
        <span className="flex shrink-0 gap-1.25">
          <span className="size-2.25 rounded-full bg-[#E0293F]" />
          <span className="size-2.25 rounded-full bg-[#FFB020]" />
          <span className="size-2.25 rounded-full bg-[#2BB673]" />
        </span>
      )}
      <span className="overflow-hidden font-mono text-[0.76rem] tracking-[0.02em] text-ellipsis whitespace-nowrap text-zinc-500">
        {title}
      </span>
    </div>
  )
}

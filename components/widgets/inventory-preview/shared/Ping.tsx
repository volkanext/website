export default function Ping({ delay = '0s' }: { delay?: string }) {
  return (
    <span className="relative size-2 shrink-0">
      <span className="block size-2 rounded-full bg-emerald-500" />
      <span
        className="absolute inset-1 animate-card-ping rounded-full border-[1.5px] border-emerald-500 opacity-[0.55] motion-reduce:animate-none"
        style={{ animationDelay: delay }}
      />
    </span>
  )
}

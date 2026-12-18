export default function Gard() {
  return (
    <div className="mt-9 grid grid-cols-3 gap-3 border-t border-zinc-200 pt-5">
      <p className="flex flex-col gap-0.5">
        <strong className="text-xl leading-tight font-bold text-orange-700">+6</strong>
        <span className="text-xs leading-relaxed text-zinc-600">proyectos en portafolio</span>
      </p>
      <p className="flex flex-col gap-0.5">
        <span className="text-xl leading-tight font-bold">
          <strong className="text-orange-700">2</strong> devs
        </span>
        <span className="text-xs leading-relaxed text-zinc-600">full-stack dedicados</span>
      </p>
      <p className="flex flex-col gap-0.5">
        <strong className="text-xl leading-tight font-bold text-orange-700">100%</strong>
        <span className="text-xs leading-relaxed text-zinc-600">código a medida</span>
      </p>
    </div>
  )
}

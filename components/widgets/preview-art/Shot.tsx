import { PreviewArt, type PreviewKind } from './PreviewArt'

export function Shot({ url = '', kind }: { url?: string; kind: PreviewKind }) {
  return (
    <figure className="shot">
      <div className="shot-bar">
        <span className="lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{url}</span>
      </div>
      <div className="pv" aria-hidden="true">
        <PreviewArt kind={kind} />
      </div>
    </figure>
  )
}

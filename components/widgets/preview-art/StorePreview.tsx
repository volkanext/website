import { TopBar, times } from './parts'

export default function StorePreview() {
  return (
    <>
      <TopBar />
      <div className="pv-banner">
        <div>
          <i className="w70" />
          <i className="w45" />
          <u />
        </div>
        <s />
      </div>
      <div className="pv-cards">
        {times(3, (i) => (
          <span key={i}>
            <s />
            <i />
            <u />
          </span>
        ))}
      </div>
    </>
  )
}

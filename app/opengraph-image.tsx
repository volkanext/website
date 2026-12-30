import { ImageResponse } from 'next/og'

export const alt = 'Volkanext — Software y diseño web a medida en Arequipa'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 90,
        background: '#09090b',
        color: '#fafafa'
      }}
    >
      <div style={{ display: 'flex', fontSize: 44, color: '#ffc47d' }}>VOLKANEXT</div>
      <div style={{ display: 'flex', fontSize: 72, marginTop: 30, lineHeight: 1.15 }}>
        Software y diseño web a medida
      </div>
      <div style={{ display: 'flex', fontSize: 34, marginTop: 30, color: '#a1a1aa' }}>
        Arequipa, Perú
      </div>
    </div>,
    size
  )
}

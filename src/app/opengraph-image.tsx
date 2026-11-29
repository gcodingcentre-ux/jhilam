import { ImageResponse } from 'next/og'

export const alt = 'Jhilam Gupta — Stories, chai & adda from Kolkata'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Latin text only: the default OG font has no Bengali glyphs, and bundling a font is not worth it yet.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#fbf3e0', padding: 36 }}>
        <div
          style={{
            flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 70px',
            background: '#ffc93c', border: '6px solid #151412', borderRadius: 40, boxShadow: '14px 14px 0 #151412',
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 8, textTransform: 'uppercase', color: '#3b362e', fontWeight: 700 }}>Kolkata · Bengali creator</div>
          <div style={{ fontSize: 132, fontWeight: 900, color: '#151412', lineHeight: 1.05, marginTop: 18 }}>Jhilam Gupta</div>
          <div style={{ fontSize: 46, color: '#151412', marginTop: 22 }}>Stories, chai &amp; adda</div>
        </div>
      </div>
    ),
    size,
  )
}

import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt =
  'Tantukala Designs — Where Heritage Becomes Art | Hand-Painted Mithila Silks & Indian Handlooms';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#E8DDC4',
          color: '#2A231E',
          padding: '64px 72px',
          border: '16px solid #76513B',
          position: 'relative',
        }}
      >
        {/* Top Provenance Eyebrow */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            borderBottom: '1px solid rgba(118, 81, 59, 0.28)',
            paddingBottom: '20px',
          }}
        >
          <span
            style={{
              fontSize: 18,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: '#B96548',
              fontWeight: 600,
            }}
          >
            MITHILA ATELIER &bull; BHAGALPUR TUSSAR
          </span>
          <span
            style={{
              fontSize: 18,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#76513B',
            }}
          >
            TANTUKALADESIGNS.COM
          </span>
        </div>

        {/* Center Editorial Title */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginTop: '16px',
            marginBottom: '16px',
          }}
        >
          <div
            style={{
              fontSize: 82,
              fontFamily: 'Georgia, serif',
              fontWeight: 400,
              letterSpacing: '0.06em',
              color: '#2A231E',
              lineHeight: 1.05,
            }}
          >
            TANTUKALA DESIGNS
          </div>
          <div
            style={{
              fontSize: 32,
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              color: '#B96548',
              lineHeight: 1.3,
            }}
          >
            Where Heritage Becomes Art
          </div>
          <div
            style={{
              fontSize: 22,
              color: 'rgba(42, 35, 30, 0.78)',
              maxWidth: '880px',
              lineHeight: 1.5,
            }}
          >
            Hand-painted Tussar silk sarees, freehand Kachni stoles, Madhubani textile art panels, and indigenous Indian handlooms crafted directly with master artisans.
          </div>
        </div>

        {/* Bottom Accent Swatches & Seal */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            borderTop: '1px solid rgba(118, 81, 59, 0.28)',
            paddingTop: '20px',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ width: 20, height: 20, borderRadius: 999, backgroundColor: '#B96548' }} />
            <div style={{ width: 20, height: 20, borderRadius: 999, backgroundColor: '#7C7A4D' }} />
            <div style={{ width: 20, height: 20, borderRadius: 999, backgroundColor: '#C28B32' }} />
            <div style={{ width: 20, height: 20, borderRadius: 999, backgroundColor: '#76513B' }} />
            <span
              style={{
                fontSize: 16,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#76513B',
                marginLeft: '10px',
              }}
            >
              CONTEMPORARY INDIAN CRAFT HOUSE
            </span>
          </div>
          <span
            style={{
              fontSize: 16,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#7C7A4D',
              fontWeight: 600,
            }}
          >
            DIRECT ARTISAN PROVENANCE
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}

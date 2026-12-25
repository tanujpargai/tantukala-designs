import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#76513B',
          color: '#E8DDC4',
          borderRadius: 36,
          border: '6px solid #C28B32',
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontFamily: 'Georgia, serif',
            fontWeight: 600,
            lineHeight: 1,
          }}
        >
          T
        </div>
        <div
          style={{
            fontSize: 16,
            letterSpacing: '0.26em',
            color: '#C28B32',
            marginTop: 6,
          }}
        >
          ATELIER
        </div>
      </div>
    ),
    { ...size }
  );
}

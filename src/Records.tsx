import React, { ReactNode, CSSProperties as Styles } from 'react';
import { AbsoluteFill as Fill, useCurrentFrame, Img, staticFile } from 'remotion';
import { Desk, Beam } from './Case';
import {
  all,
  at,
  seq,
  seed,
  ink,
  C,
  red,
  mint,
  grain,
  Monitor,
  Character,
  Footage,
  City,
  Shutter,
  Film,
  Glint,
  Dust,
  pop,
  ease,
  A,
  Deco,
} from './World';

export function Vinyl({ size, gold = false, f = 0 }: { size: number; gold?: boolean; f?: number }) {
  const base = gold ? '#df9136' : '#0d1020',
    lit = gold ? '#fff4a9' : '#4c5c75',
    rim = gold ? '#ffe78f' : '#2d3541';
  return (
    <div
      style={{
        ...at(0, 0, size, size),
        borderRadius: '50%',
        boxShadow: '4px 7px 0 #130e1e,16px 27px 32px #030416ab',
        border: `5px solid ${rim}`,
        background: `repeating-radial-gradient(circle closest-side,transparent 0 3px,#03051262 4px 5px),repeating-conic-gradient(from ${f * 1.1}deg,${base},${lit} 14%,${base} 23%,${rim} 27%,${base} 34%,${lit} 39%,${base} 46%,${base} 50%)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '32%',
          borderRadius: '50%',
          border: '5px solid ' + C,
          background: '#a01d39',
          overflow: 'hidden',
          transform: `rotate(${f * 3.333}deg)`,
        }}
      >
        <div
          style={{
            ...all,
            textAlign: 'center',
            paddingTop: '7%',
            fontSize: size * 0.056,
            lineHeight: 1.3,
            letterSpacing: 1,
          }}
        >
          VENUS
          <br />★
        </div>
        <div style={{ position: 'absolute', borderRadius: '50%', inset: '46%', background: '#080d1c' }} />
        <div
          style={{
            position: 'absolute',
            top: '65%',
            width: '100%',
            color: C,
            fontSize: size * 0.047,
            textAlign: 'center',
          }}
        >
          NOVA
        </div>
      </div>
    </div>
  );
}
export function Sleeve({ size }: { size: number }) {
  return (
    <div
      style={{
        ...at(0, 0, size, size),
        background: '#191622',
        border: '6px solid #f5d09e',
        boxShadow: '6px 9px 0 #340f26,22px 32px 40px #03061c9c',
        overflow: 'hidden',
      }}
    >
      <Img src={staticFile('Venus.jpg')} style={{ ...all, objectFit: 'cover' }} />
      <div style={{ ...all, background: 'linear-gradient(transparent 36%,#56123833 45%,#1d1029 98%)' }} />
      {seq(2, (i) => (
        <div style={{ position: 'absolute', inset: 10 + i * 6, border: '2px solid #ffdf97' }} />
      ))}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          textAlign: 'center',
          bottom: '13%',
          color: C,
          fontSize: size * 0.15,
          letterSpacing: 1,
          lineHeight: 1.3,
          textShadow: '2px 7px #761634',
        }}
        className="paper"
      >
        Venus Nova
      </div>
      <div
        className="mono"
        style={{
          position: 'absolute',
          width: '100%',
          textAlign: 'center',
          bottom: '8%',
          color: '#fbe7cc',
          fontSize: size * 0.039,
          letterSpacing: size * 0.015,
        }}
      >
        VENUS RISING
      </div>
      <div style={{ ...all, backgroundImage: grain }} />
      <Glint x={size * 0.83} y={size * 0.12} size={size * 0.17} />
    </div>
  );
}
export function Fact({ text, color = C, style }: { text: string; color?: string; style?: Styles }) {
  return (
    <div
      className="pen"
      style={{
        ...at(72, 755, 763, 154),
        color: ink,
        lineHeight: '135px',
        textAlign: 'center',
        fontSize: 84,
        transform: 'rotate(-6deg)',
        ...style,
      }}
    >
      <div
        style={{
          ...all,
          background: color,
          clipPath:
            'polygon(1% 25%,6% 12%,1% 9%,99% 1%,96% 15%,100% 30%,94% 44%,99% 62%,97% 87%,100% 93%,55% 95%,0 100%,5% 80%,0 82%,4% 57%,0 51%)',
        }}
      />
      <span style={{ position: 'relative' }}>{text}</span>
    </div>
  );
}
export const Reverse = () => {
  const t = useCurrentFrame();
  const k = ease(t, 49, 76);
  return (
    <Character cut={1558}>
      <Film dark={0.62} />
      <svg style={all} viewBox="0 0 1920 1080">
        <g transform={`translate(346 466) rotate(${-90 + 270 * ease(t, 0, 44)}) scale(${pop(t, 15)})`}>
          <path
            d="M-110 120A168 168 0 1 0 -156 -67L-220 -108L-182 33L-48 -23L-101 -49A105 105 0 1 1 -65 72Z"
            fill="#fe4744"
            stroke="#171025"
            strokeWidth={15}
          />
          <path
            d="M119 -56 Q82 -135 -19 -136 Q93 -127 117 -68"
            stroke="#fff6d8"
            fill="none"
            strokeWidth={7}
          />
        </g>
      </svg>
      <div
        style={{
          ...at(-1594 + k * 1863, -240, 1570, 1570),
          transform: `scale(${1 + k * 0.64}) rotate(${t * 3}deg)`,
          display: t < 49 ? 'none' : 'block',
        }}
      >
        <Vinyl size={1570} />
      </div>
    </Character>
  );
};

export function Comparison({ record, visual }: { record: ReactNode; visual: ReactNode }) {
  const t = useCurrentFrame();
  const p = ease(t, 0, 83);
  return (
    <Desk pan={-110 * p} photo={false}>
      <div
        style={{
          ...all,
          transform: `perspective(2200px) rotateY(${9 - 14 * p}deg) rotateX(${13 - p * 9}deg) rotateZ(${-6 + p * 9}deg) scale(${1.16 - 0.22 * p}) translateX(${143 - 150 * p}px)`,
        }}
      >
        {visual}
        {record}
      </div>
    </Desk>
  );
}
export function Sales() {
  const f = useCurrentFrame();
  const u = ease(f, 3, 80);
  return (
    <Comparison
      record={
        <div style={{ ...at(81, 139, 682, 682), transform: `rotate(${-12 + 6 * u}deg)` }}>
          <div style={{ ...at(15 + 191 * u, 32, 630, 630) }}>
            <Vinyl f={f} size={630} />
          </div>
          <Sleeve size={682} />
        </div>
      }
      visual={
        <>
          <Deco style={{ ...at(930, 141, 956, 594), transform: 'rotate(2deg)' }}>
            <Footage cut={1634} style={{ transform: 'scale(1.17)' }} />
          </Deco>
          <div
            style={{
              ...at(1162, 736, 635, 235),
              transform: `translateY(${87 - 87 * ease(f, 76, 101)}px) rotate(-4deg)`,
              opacity: ease(f, 76, 100),
              background: '#f4dda6',
              color: '#21182a',
              borderRadius: '30% 30% 8px 8px',
              border: '12px solid #152335',
              boxShadow: '0 12px #07101e,0 20px 20px #1116',
            }}
          >
            <svg style={all} viewBox="0 0 620 212">
              {seq(23, (i) => (
                <g transform={`rotate(${-65 + (i * 130) / 22} 310 237)`}>
                  <path d={`M310 4v${i % 2 ? 19 : 32}`} stroke={i < 6 ? '#c3312c' : ink} strokeWidth={6} />
                </g>
              ))}
              <g transform={`rotate(${12 - 66 * ease(f, 90, 124) + Math.sin(f * 0.34) * 3} 310 185)`}>
                <path d="M305 185L310 14L318 185" stroke="#af1429" strokeWidth="6" />
              </g>
              <circle cx={310} cy={185} r={17} fill={ink} />
            </svg>
            <div
              style={{
                ...at(174, 141, 262, 70),
                color: '#351828',
                background: '#f4dda6',
                textAlign: 'center',
                fontSize: 48,
                letterSpacing: 8,
              }}
            >
              VENDAS
            </div>
          </div>
        </>
      }
    />
  );
}
export function Lift() {
  const f = useCurrentFrame();
  const p = ease(f, 21, 96);
  return (
    <Fill>
      <City dolly={p * 0.36} pan={-f * 1.51} />
      <div style={{ ...all, transform: `rotate(${-4 + p * 7}deg) translateY(${28 - p * 42}px)` }}>
        <Monitor cut={1812} w={1368} tilt={15 - 21 * p} crop={1.28} />
      </div>
      <svg style={all} viewBox="0 0 1920 1080">
        {seq(10, (i) => {
          const h = (65 + i ** 1.8 * 5.2) * ease(f, 38 + i * 4, 60 + i * 4);
          return <path d={`M${262 + i * 159} 1030v-${h}h102v${h}Z`} fill={mint} opacity={0.33} />;
        })}
        {['#121529', '#73fcd3'].map((col, i) => (
          <path
            key={col}
            d="M118 934L515 827L688 910L1032 723L1261 732L1734 232"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={col}
            strokeWidth={i ? 24 : 51}
            pathLength={1}
            strokeDasharray="1 2"
            strokeDashoffset={1 - ease(f, 29, 101)}
            fill="none"
          />
        ))}
        <g transform={`translate(1734 232) scale(${pop(f - 97, 12)})`}>
          {[ink, mint].map((col, i) => (
            <path
              key={col}
              d="M-172 43L0 0L-30 171"
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke={col}
              strokeWidth={i ? 24 : 51}
              fill="none"
            />
          ))}
        </g>
      </svg>
      <Glint x={1721} y={245} size={167} scale={pop(f - 93)} />
      <Dust tint={mint} />
    </Fill>
  );
}
export function Success() {
  const f = useCurrentFrame(),
    k = pop(f - 4, 15);
  return (
    <Character cut={1926}>
      <div
        style={{
          ...at(90, 236, 575, 575),
          transform: `perspective(1150px) rotateY(${-26 + 32 * ease(f, 4, 64)}deg) scale(${k})`,
        }}
      >
        <Vinyl f={f} size={575} gold />
        <Glint x={97} y={105} size={220} scale={1 + Math.sin(f / 6) * 0.4} />
      </div>
      {seq(12, (i) => (
        <Glint
          x={34 + seed(i) * 761}
          y={115 + seed(i + 17) * 785}
          scale={k * (0.54 + 0.48 * Math.sin(i * 4 + f * 0.18))}
          size={88}
        />
      ))}
    </Character>
  );
}

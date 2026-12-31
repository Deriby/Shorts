import React, { CSSProperties as Styles, ReactNode } from 'react';
import { AbsoluteFill as Fill, Img, interpolate, random, staticFile, useCurrentFrame } from 'remotion';
import { Video } from '@remotion/media';
export const C = '#ffe3a2',
  ink = '#100e22',
  red = '#ff343f',
  mint = '#75ffe6';
export const at = (left: number, top: number, width: number | string, height: number | string): Styles => ({
  position: 'absolute',
  left,
  top,
  width,
  height,
});
export const all: Styles = { position: 'absolute', inset: 0, width: '100%', height: '100%' };
export const A = (v: number) => Math.min(1, Math.max(0, v));
export function ease(t: number, a: number, b: number) {
  const p = A((t - a) / (b - a));
  return p * p * (3 - 2 * p);
}
export function pop(f: number, d = 15) {
  const p = A(f / d);
  return 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;
}
export const seq = (n: number, fn: (i: number) => ReactNode) =>
  Array.from({ length: n }, (_, i) => <React.Fragment key={i}>{fn(i)}</React.Fragment>);
export const seed = (i: number) => random('ray.' + i);
export const grain = `url("${staticFile('Tinta.png')}")`;
export const Footage = ({
  cut = 0,
  src = 'Edicao.mp4',
  style = {},
}: {
  cut?: number;
  src?: string;
  style?: Styles;
}) => <Video src={staticFile(src)} trimBefore={cut} muted objectFit="cover" style={{ ...all, ...style }} />;
export const Character = ({ cut, children }: { cut: number; children?: ReactNode }) => (
  <Fill>
    <Footage cut={cut} />
    {children}
  </Fill>
);
export const Film = ({ dark = 0.8 }: { dark?: number }) => (
  <Fill
    style={{
      background: 'radial-gradient(ellipse at center,transparent 47%,#09051840 73%,#060415b8)',
      opacity: dark,
    }}
  />
);
export const Glint = ({
  x,
  y,
  size = 60,
  color = C,
  scale = 1,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  scale?: number;
}) => (
  <div
    style={{
      ...at(x - size / 2, y - size / 2, size, size),
      transform: `scale(${scale})`,
      background: `radial-gradient(closest-side,${color},transparent)`,
    }}
  >
    <div
      style={{
        ...all,
        background: '#fff6df',
        clipPath: 'polygon(50% 0,55% 42%,100% 50%,55% 57%,50% 100%,44% 57%,0 50%,44% 42%)',
      }}
    />
  </div>
);
export function Dust({
  snow = false,
  count = 29,
  tint = C,
}: {
  snow?: boolean;
  count?: number;
  tint?: string;
}) {
  const f = useCurrentFrame();
  return (
    <svg style={all} viewBox="0 0 1920 1080">
      {seq(count, (i) => {
        const a = seed(i + 23);
        return (
          <circle
            cx={1920 * seed(i + 41) + Math.sin(0.014 * f + i) * 32}
            cy={
              ((2600 * 1080 + 1150 * seed(i + 91) + (snow ? 1 : -1) * f * (0.5 + a * (snow ? 3 : 0.65))) %
                1110) -
              14
            }
            r={1.4 + a * a * (snow ? 6 : 2.4)}
            fill={snow ? '#fffaf0' : tint}
            opacity={0.52 + 0.32 * Math.cos(i + 0.032 * f)}
          />
        );
      })}
    </svg>
  );
}
export function City({ dolly = 0, pan = 0 }: { dolly?: number; pan?: number }) {
  const f = useCurrentFrame();
  const plane = (img: string, k: number) => (
    <Img
      src={staticFile(img + '.png')}
      style={{
        ...at(-320, -74, 2560, 1200),
        transform: `translate(${(f * 0.21 + pan) * k}px,${dolly * k * 80}px) scale(${1 + dolly * k * 0.22})`,
      }}
    />
  );
  return (
    <Fill style={{ overflow: 'hidden', background: '#0f2038' }}>
      {plane('Ceu', 0.13)}
      {plane('Plano0', 0.32)}
      {seq(3, (i) => (
        <div
          style={{
            ...at([214, 1590, 1320][i], -360, 355, 1270),
            transformOrigin: '50% 100%',
            transform: `rotate(${[18, -21, -9][i] + Math.sin(f * 0.017 + i * 1.9) * 17}deg)`,
            clipPath: 'polygon(0 0,100% 0,51% 100%,49% 100%)',
            background: 'linear-gradient(transparent,#a6ffed22,#fff1c685)',
          }}
        />
      ))}
      {plane('Plano1', 0.63)}
      <svg viewBox="0 0 1920 1080" style={all}>
        {seq(7, (i) => {
          const left = i % 2 === 0;
          const dx = ((3800 + i * 893 + (left ? -1 : 1) * f * (3.4 + i * 0.55)) % 2340) - 120;
          return (
            <g
              transform={`translate(${dx} ${155 + ((i * 209) % 750) + Math.sin(i + f / 67) * 27}) scale(${(left ? -1 : 1) * (0.6 + i * 0.13)} ${0.6 + i * 0.13})`}
            >
              <path d="M-120 4H1V8L-130 6M-72 11H-2V13Z" fill="#6cf6ff" opacity=".66" />
              <path
                d="M-4 -10L11 -1L21 -12L43 -12L57 -2L69 1L60 9L7 9Z"
                fill="#151228"
                stroke="#090f20"
                strokeWidth="2"
              />
              <path d="M22 -3L26 -10H42L51 -3Z" fill="#fcc78a" />
              <path d="M2 2H46" stroke="#c75043" strokeWidth="4" />
              <path d="M58 2L159 -5L157 15L58 6Z" fill="#ffeab7" opacity=".18" />
              <circle cx="61" cy="3" r="3.5" fill="#fffaaf" />
            </g>
          );
        })}
      </svg>
      {plane('Plano2', 1.15)}
      <Fill style={{ backgroundImage: grain, opacity: 0.62 }} />
      <Film dark={0.78} />
    </Fill>
  );
}
export function Deco({
  children,
  style,
  bulbs = false,
}: {
  children?: ReactNode;
  style?: Styles;
  bulbs?: boolean;
}) {
  const f = useCurrentFrame();
  return (
    <div
      className="gold"
      style={{ position: 'absolute', padding: 15, border: '5px solid #171123', ...style }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          border: '8px solid #101422',
          outline: '2px solid #703727',
          boxShadow: '0 0 0 4px #ffdc8b',
          background: ink,
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
      {seq(4, (i) => (
        <div
          style={{
            position: 'absolute',
            left: i % 2 ? '100%' : '0%',
            top: i > 1 ? '100%' : '0%',
            transform: 'translate(-50%,-50%) rotate(45deg)',
            background: '#f8cb7b',
            border: '4px solid #3e2030',
            width: 33,
            height: 33,
            boxShadow: 'inset 0 0 0 6px #a75831',
          }}
        />
      ))}
      {bulbs &&
        seq(2, (j) => (
          <div
            style={{
              position: 'absolute',
              height: 24,
              left: 30,
              right: 30,
              ...(j ? { bottom: -3 } : { top: -4 }),
              display: 'flex',
              justifyContent: 'space-evenly',
            }}
          >
            {seq(25, (i) => (
              <div
                style={{
                  width: 15,
                  height: 15,
                  background: (Math.floor(f / 5) + i) % 4 === 1 ? '#c47842' : '#fff6ad',
                  border: '2px solid #9d5824',
                  borderRadius: '100%',
                  boxShadow: '0 0 9px #ffbe45',
                }}
              />
            ))}
          </div>
        ))}
    </div>
  );
}
export function Monitor({
  cut,
  children,
  x = 960,
  y = 535,
  w = 1340,
  tilt = 0,
  crop = 1.31,
  tx = 0,
  ty = 0,
  h = w * 0.565,
}: {
  cut: number;
  children?: ReactNode;
  x?: number;
  y?: number;
  w?: number;
  tilt?: number;
  crop?: number;
  tx?: number;
  ty?: number;
  h?: number;
}) {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        ...at(x - w / 2, y - h / 2, w, h),
        transform: `perspective(2600px) rotateY(${tilt + Math.cos(f * 0.028) * 2}deg) rotateX(${Math.sin(f * 0.03) * 2}deg)`,
      }}
    >
      <div
        style={{
          ...at(-36, -35, w + 72, h + 96),
          background: 'linear-gradient(155deg,#688e8d,#214052 30%,#182032 53%,#463446)',
          borderRadius: 54,
          border: '9px solid #101323',
          boxShadow: 'inset 0 7px #ffebbe8c,0 12px #191025,0 25px #090f16,0 48px 70px #050813d4',
        }}
      />
      <div
        style={{
          ...at(-7, -9, w + 14, h + 14),
          borderRadius: 38,
          background: 'linear-gradient(120deg,#ffdc96,#683022,#ffdb80,#a55f34)',
          padding: 9,
          boxShadow: '0 0 0 5px #120f1e',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            borderRadius: 30,
            background: '#100f1c',
          }}
        >
          <Footage cut={cut} style={{ transform: `translate(${tx}%,${ty}%) scale(${crop})` }} />
          <div
            style={{
              ...all,
              background:
                'linear-gradient(145deg,#8adfff30 2%,transparent 26%,transparent 65%,#86418325),repeating-linear-gradient(0deg,#0002 0px,transparent 1px,transparent 4px)',
              boxShadow: 'inset 0 0 31px #000c',
              borderRadius: 29,
            }}
          />
          {children}
        </div>
      </div>
      <div
        style={{
          ...at(28, h + 20, 191, 17),
          background: 'repeating-linear-gradient(103deg,#081624 0px 6px,transparent 7px 16px)',
        }}
      />
      <div
        style={{
          ...at(0, h + 10, w, 39),
          textAlign: 'center',
          color: '#ffdf9e',
          fontSize: 22,
          letterSpacing: 7,
        }}
      >
        MASSACOTE TUBE
      </div>
      {seq(3, (i) => (
        <div
          style={{
            ...at(w - 45 - i * 33, h + 21, 13, 13),
            background: i === 0 ? '#89ffbd' : '#705c57',
            borderRadius: 15,
            boxShadow: i ? 'none' : '0 0 13px #58ffe0',
          }}
        />
      ))}
    </div>
  );
}
export function Shutter({ k }: { k: number }) {
  if (k <= 0) return null;
  return (
    <svg style={all} viewBox="0 0 1920 1080">
      {seq(9, (i) => (
        <g transform={`translate(960 540) rotate(${i * 40 + 52 * k}) translate(0 ${-1180 * (1 - k) + 3})`}>
          <path d="M-1500 0H0L1350 -1133V-2070H-1500Z" stroke="#403746" strokeWidth="4" fill="#0d1120" />
          <path d="M-1350 -40H-80" stroke="#b99255" strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
}

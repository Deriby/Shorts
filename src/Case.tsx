import React, { CSSProperties as Styles, ReactNode } from 'react';
import { AbsoluteFill as Fill, Img, staticFile, useCurrentFrame } from 'remotion';
import {
  at,
  all,
  C,
  red,
  ink,
  mint,
  grain,
  Glint,
  seed,
  City,
  Dust,
  Shutter,
  Monitor,
  Character,
  Footage,
  Film,
  seq,
  ease,
  pop,
  A,
  Deco,
} from './World';

export function Desk({
  children,
  pan = 0,
  photo = true,
}: {
  children?: ReactNode;
  pan?: number;
  photo?: boolean;
}) {
  const f = useCurrentFrame();
  return (
    <Fill style={{ overflow: 'hidden', background: '#1b1220' }}>
      <div
        style={{
          ...at(-400 + pan, -300, 2760, 1680),
          transform: 'rotate(-8deg)',
          background:
            'repeating-linear-gradient(0deg, #21121e 0 6px,#76402f 8px,#422027 14px,#462127 152px,#2a1322 155px)',
        }}
      >
        {seq(130, (i) => (
          <div
            style={{
              ...at(seed(i) * 1950, i * 13, 130 + seed(i + 5) * 930, 2 + seed(i + 3) * 4),
              borderRadius: '90%',
              background: i % 3 ? '#0e081c33' : '#c86b4433',
            }}
          />
        ))}
        <div style={{ ...all, backgroundImage: grain }} />
        <div
          style={{
            ...at(62, 104, 1030, 1210),
            background: '#af723b',
            transform: 'rotate(-18deg)',
            boxShadow: '20px 22px 35px #0b0717',
            borderRadius: 8,
          }}
        >
          <div
            style={{ ...at(1025, 122, 85, 298), background: '#af723b', borderRadius: '0 16px 20px 0' }}
          />
          <div
            style={{
              ...at(105, 133, 710, 250),
              border: '14px double #702723',
              fontSize: 134,
              textAlign: 'center',
              color: '#702723',
            }}
          >
            METRÓPIA
          </div>
        </div>
        {photo && (
          <div
            style={{
              ...at(1670, 319, 710, 1024),
              padding: 33,
              background: '#cfb28b',
              boxShadow: '10px 29px 30px #090919bb',
              transform: 'rotate(19deg)',
            }}
          >
            <Img
              src={staticFile('Venus.jpg')}
              style={{ width: '100%', height: 818, objectFit: 'cover', filter: 'sepia(.72)' }}
            />
            <div className="pen" style={{ textAlign: 'center', fontSize: 82, color: '#251621' }}>
              Venus Nova
            </div>
          </div>
        )}
      </div>
      <Fill
        style={{
          background:
            'radial-gradient(ellipse at 36% -22%,#ffc56266 10%,transparent 70%),linear-gradient(120deg,#1a0c18ab,transparent 56%,#100c1ca8)',
        }}
      />
      {children}
      <div
        style={{
          ...at(-600 + 80 * Math.sin(f * 0.012), -340, 3350, 1900),
          transform: 'rotate(-23deg)',
          background:
            'repeating-linear-gradient(#09072070 0,#07071c45 66px,transparent 75px,transparent 197px)',
          opacity: 0.43,
        }}
      />
      <Film dark={0.81} />
      <Dust count={19} />
    </Fill>
  );
}
export function Beam({
  x,
  deg,
  color = '#ffe7a3',
  amount = 0.23,
}: {
  x: number;
  deg: number;
  color?: string;
  amount?: number;
}) {
  return (
    <div
      style={{
        ...at(x - 396, -38, 792, 1360),
        background: `linear-gradient(${color},${color}00)`,
        transformOrigin: '50% top',
        transform: `rotate(${deg}deg)`,
        opacity: amount,
        clipPath: 'polygon(46% 0,54% 0,100% 100%,0 100%)',
      }}
    />
  );
}
export const Cinema = () => {
  const f = useCurrentFrame();
  const p = ease(f, 78, 140);
  return (
    <Fill style={{ background: '#090718' }}>
      <City pan={f * 0.48} dolly={0.08} />
      <div style={{ ...all, transform: `scale(${0.92 + p * 0.49})` }}>
        <Monitor cut={854} w={1420} tilt={11 - p * 10} crop={1.3} y={520} />
      </div>
      <Beam x={130} deg={-8} color="#ff363b" />
      <Beam x={1740} deg={10} color="#ff3646" />
      {seq(2, (i) => (
        <div
          style={{
            position: 'absolute',
            top: -130,
            width: 468,
            height: 1540,
            background: 'repeating-linear-gradient(90deg,#250924 0,#65112b 23px,#9b1730 45px,#340921 84px)',
            borderRadius: '43%',
            transform: `rotate(${i ? 12 : -12}deg)`,
            ...(i ? { right: -211 - p * 290 } : { left: -211 - p * 290 }),
            boxShadow: '0 20px 32px #000b',
            border: '7px solid #66132a',
          }}
        />
      ))}
      <Dust />
      <Shutter k={1 - ease(f, 0, 17)} />
    </Fill>
  );
};
export function Marquee({ text, on }: { text: string; on: number }) {
  const f = useCurrentFrame() - on;
  if (f < 0) return null;
  return (
    <div
      style={{
        ...at(418, 791, 1084, 193),
        transform: `perspective(980px) rotateX(${(1 - pop(f, 22)) * 85}deg) rotateZ(-3deg)`,
        transformOrigin: 'bottom',
      }}
    >
      {seq(2, (i) => (
        <div
          style={{
            ...at(i ? 947 : -137, 46, 265, 97),
            background: 'repeating-linear-gradient(#ffcc77 0px,#d6954a 10px,#431e29 12px,#381426 23px)',
            clipPath: i ? 'polygon(0 0,100% 0,66% 100%,0 100%)' : 'polygon(0 0,100% 0,100% 100%,34% 100%)',
          }}
        />
      ))}
      <Deco style={all} bulbs>
        <div
          style={{
            ...all,
            textAlign: 'center',
            paddingLeft: 10,
            background: '#520f27',
            lineHeight: '137px',
            letterSpacing: 12,
            fontSize: 112,
            color: '#fff2bf',
            textShadow: '0 4px #f45133,0 0 24px #ff4b35',
          }}
        >
          {text.split('').map((x, i) => (
            <span key={i} style={{ opacity: f < 2 + i * 0.95 ? 0.21 : 1 }}>
              {x}
            </span>
          ))}
        </div>
      </Deco>
    </div>
  );
}
export const Singer = () => {
  const f = useCurrentFrame();
  return (
    <Fill>
      <Footage cut={992} />
      <Beam x={515} deg={-23 + 6 * Math.cos(f * 0.06)} color="#ffdfaf" amount={0.16} />
      <Beam x={1350} deg={19 + 7 * Math.sin(f * 0.036)} color="#ffd2e6" amount={0.2} />
      <Film />
      <Dust count={32} />
      {seq(2, (i) => (
        <div
          style={{
            ...at(-50, 780 + 254 * (1 - ease(f, 26, 49)), 2020, 380),
            transform: i ? 'rotateY(180deg)' : 'none',
          }}
        >
          <div
            style={{
              ...at(0, 0, 830, 380),
              clipPath: 'polygon(0 0,100% 42%,100% 100%,0 100%)',
              background:
                'repeating-linear-gradient(84deg,#240b19 4px,#54132b 35px,#6e1322 55px,#1f0916 81px)',
            }}
          />
          <div className="gold" style={{ ...at(0, 82, 835, 16), transform: 'rotate(10.9deg)' }} />
          {seq(5, (k) => (
            <div
              key={k}
              style={{
                ...at(95 + k * 82, 81 + k * 16, 26, 26),
                background: '#ffc976',
                border: '4px solid #9a4f24',
                borderRadius: '50%',
                boxShadow: '0 0 19px #ff7f16',
              }}
            />
          ))}
        </div>
      ))}
      <Marquee text="VENUS NOVA" on={32} />
      {seq(4, (i) => (
        <Glint
          x={112 + seed(i + 70) * 1670}
          y={430 + seed(i + 23) * 340}
          size={186}
          scale={Math.max(0, Math.sin(f * 0.17 + i * 13.45)) ** 8}
        />
      ))}
      <Fill style={{ background: '#fff5df', opacity: ease(f, 156, 164) }} />
    </Fill>
  );
};

export function Stamp({ text, delay, style }: { text: string; delay: number; style?: Styles }) {
  const t = useCurrentFrame() - delay;
  if (t < 0) return null;
  const r = ease(t, 0, 7);
  return (
    <div
      style={{
        ...at(0, 0, 600, 190),
        ...style,
        transform: `rotate(-10deg) scale(${2.12 - 1.12 * r})`,
        opacity: r,
      }}
    >
      <div
        style={{
          ...all,
          fontSize: 126,
          color: '#b41e24',
          border: '9px solid',
          boxShadow: 'inset 0 0 0 5px #f8deaa,inset 0 0 0 9px #ad1c28',
          borderRadius: 10,
          textAlign: 'center',
          lineHeight: '172px',
          letterSpacing: 3,
          backgroundImage: grain,
        }}
      >
        {text}
      </div>
      {seq(21, (i) => (
        <div
          style={{
            ...at(seed(i) * 587, i % 2 ? 3 : 183, 6 + seed(i + 4) * 15, seed(i) * 12),
            background: '#af2324',
            borderRadius: '50%',
            transform: `translateY(${(i % 2 ? -1 : 1) * ease(t, 6, 17) * seed(i + 9) * 52}px)`,
          }}
        />
      ))}
    </div>
  );
}
export const News = ({ title = 'O METROPOLITANO' }: { title?: string }) => {
  const f = useCurrentFrame();
  const l = ease(f, 0, 26),
    hit = 0;
  return (
    <Desk pan={l * 104}>
      <div
        style={{
          ...at(218, 22 - hit * 10, 1484, 1200),
          padding: '34px 55px',
          backgroundColor: '#f5e2bd',
          color: '#201826',
          boxShadow: '6px 35px 60px #020317dc',
          transform: `perspective(2400px) rotateX(${9 - 7 * l}deg) rotateZ(${-14 + 11 * l + f * 0.026}deg) scale(${1.21 - 0.27 * l + 0.03 * hit})`,
        }}
      >
        <div
          className="paper"
          style={{
            height: 165,
            fontSize: 142,
            letterSpacing: -6,
            textAlign: 'center',
            borderBlock: '9px double',
            lineHeight: '144px',
          }}
        >
          {title}
        </div>
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 25,
            padding: '9px 0',
            borderBottom: '4px solid',
          }}
        >
          <span>EDIÇÃO EXTRA</span>
          <span>★ &nbsp; METRÓPIA &nbsp; ★</span>
          <span>ESPETÁCULO</span>
        </div>
        <div style={{ display: 'flex', gap: 29, marginTop: 24 }}>
          <div
            style={{
              position: 'relative',
              width: 1055,
              height: 671,
              overflow: 'hidden',
              border: '7px solid #271222',
            }}
          >
            <Footage src="Imprensa.mp4" style={{ filter: 'sepia(.38) contrast(1.1)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="paper" style={{ fontSize: 62, lineHeight: 1 }}>
              Venus
              <br />
              Nova
            </div>
            {seq(28, (i) => (
              <div
                style={{
                  height: i === 0 ? 10 : 6,
                  marginTop: 10,
                  background: i === 0 ? '#201627' : '#5c483c',
                  width: i % 6 === 5 ? '67%' : '100%',
                }}
              />
            ))}
          </div>
        </div>
        <div
          style={{
            ...at(55, 960, 1376, 220),
            borderTop: '10px double',
            background: 'repeating-linear-gradient(transparent 0px 11px,#665346 12px 17px)',
          }}
        />
        <div style={{ ...all, backgroundImage: grain }} />
        <Stamp delay={16} text="ACUSADA?!" style={{ left: 786, top: 685, background: '#f7e4ba' }} />
      </div>
      <Fill style={{ background: '#fff5dc', opacity: 1 - ease(f, 0, 13) }} />
      {f >= 74 && (
        <svg style={all} viewBox="0 0 1920 1080">
          {seq(24, (i) => {
            const y = 1096 - ease(f, 74 + seed(i + 10) * 8, 96) * (170 + seed(i) * 260);
            return (
              <path
                d={
                  'M' +
                  (i * 90 - 40) +
                  ' 1120 q-69 -67 -24 -102 Q' +
                  (i * 90 + 8) +
                  ' ' +
                  (y + 100) +
                  ' ' +
                  (i * 90 - 33) +
                  ' ' +
                  y +
                  ' q115 102 101 271L' +
                  (i * 90 + 81) +
                  ' 1160Z'
                }
                fill={i % 2 ? '#ff5c27' : '#ffb842'}
                opacity={0.85 * ease(f, 74, 87)}
              />
            );
          })}
        </svg>
      )}
    </Desk>
  );
};
export const Burnt = () => {
  const f = useCurrentFrame();
  const a = pop(f, 12);
  return (
    <Character cut={1250}>
      <Film dark={0.26} />
      <svg viewBox="0 0 1920 1080" style={all}>
        {seq(3, (i) => (
          <path
            d={`M${425 + 158 * i} 231 q${47 * Math.cos(f / 13 + i)} -32 0 -72 t0 -68`}
            stroke="#351329"
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={185}
            strokeDashoffset={185 * (1 - ease(f, 0, 22))}
            fill="none"
          />
        ))}
        {seq(12, (i) => {
          const q = (i + f / 7) % 2;
          return (
            <path
              d="M0 0L6 -13L12 0L6 13Z"
              transform={`translate(${147 + seed(i + 3) * 825} ${860 - q * 112})`}
              fill={i % 2 ? '#ffb440' : '#fe5024'}
              opacity={1 - q / 2}
            />
          );
        })}
      </svg>
      <div
        className="pen"
        style={{
          ...at(145, 747, 976, 171),
          color: ink,
          fontSize: 109,
          lineHeight: '151px',
          textAlign: 'center',
          transform: `rotate(-4deg) scale(${a})`,
        }}
      >
        <div
          style={{
            ...all,
            background: '#ffce50',
            clipPath: 'polygon(0 17%,98% 1%,95% 20%,100% 46%,95% 65%,100% 88%,0 99%,5% 65%,1% 50%,4% 34%)',
          }}
        />
        <span style={{ position: 'relative' }}>CHURRASCADO?!</span>
      </div>
    </Character>
  );
};
export const Career = () => {
  const f = useCurrentFrame();
  const a = pop(f - 53, 14);
  return (
    <Character cut={1374}>
      <Film dark={0.55} />
      <svg style={all} viewBox="0 0 1920 1080">
        <g transform={`translate(270 430) rotate(-12) scale(${a})`}>
          <rect
            x="-177"
            y="-71"
            width="398"
            height="220"
            rx="19"
            fill="#fff3cb"
            stroke={ink}
            strokeWidth="12"
          />
          <path
            d="M-143 87L-59 34L1 55 59 -9L129 43"
            stroke="#1d565a"
            strokeWidth="22"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M123 31L193 249M189 261L110 191M189 261L229 164"
            stroke={red}
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="461"
            strokeDashoffset={461 * (1 - ease(f, 86, 110))}
            fill="none"
          />
        </g>
      </svg>
    </Character>
  );
};
export const Cat = () => {
  const f = useCurrentFrame();
  return (
    <Fill>
      <Footage cut={1488} />
      <Film />
      {seq(2, (i) => (
        <div
          key={i}
          className="pen"
          style={{
            ...at(i ? 1370 : 303, 202 + 94 * i, 277, 380),
            fontSize: 258,
            color: '#ffdb5a',
            WebkitTextStroke: '10px #221527',
            textShadow: '6px 9px #efe3b1',
            transform: `rotate(${(i ? 1 : -1) * (19 + 7 * Math.sin(f / 6))}deg) scale(${pop(f - i * 19)})`,
          }}
        >
          ?
        </div>
      ))}
    </Fill>
  );
};

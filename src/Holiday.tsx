import React from 'react';
import { AbsoluteFill as Fill, useCurrentFrame, Sequence } from 'remotion';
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
} from './World';

function Lights() {
  const t = useCurrentFrame();
  return (
    <svg style={all} viewBox="0 0 1920 1080">
      <path d="M-20 4Q470 172 960 0Q1440 176 1940 4" fill="none" stroke="#131022" strokeWidth="12" />
      {seq(23, (i) => {
        const x = 80 * i + 75;
        const n = (x % 960) / 960;
        const y = 344 * n * (1 - n);
        const tone = ['#ffe784', '#fc665a', '#71ffe4'][i % 3];
        const amp = 0.74 + 0.26 * Math.sin((t - i * 4) * 0.12);
        return (
          <g transform={`translate(${x} ${y}) rotate(${8 * Math.sin(i + 0.05 * t)})`}>
            <path d="M-3 -3L-3 15H-11V29H11V15H3V-3Z" fill="#21162e" />
            <ellipse cy="47" rx="18" ry="25" fill={tone} stroke="#472433" strokeWidth={4} />
            <circle cy="48" r="47" fill={tone} opacity={0.14 * amp} />
            <circle cy="48" r="28" fill={tone} opacity={0.39 * amp} />
            <ellipse cy="44" cx="-4" rx="6" ry="14" fill="#fffae4" opacity={amp} />
          </g>
        );
      })}
    </svg>
  );
}

export function Roof() {
  const t = useCurrentFrame();
  const run = ease(t, 13, 114);
  return (
    <Fill style={{ background: ink }}>
      <City dolly={run * 0.74} pan={-114 * run} />
      <div style={{ ...all, transform: `translateX(${(1 - run) * -87}px) scale(${0.91 + 0.594 * run})` }}>
        <Monitor cut={0} w={1325} y={534} tilt={-17 * (1 - run)} crop={1} />
      </div>
      <Film dark={0.42} />
      <Dust count={57} snow />
      <div style={{ ...all, transform: `translateY(${-run * 350}px)` }}>
        <Lights />
      </div>
    </Fill>
  );
}

export function Calendar({ label = 'HOJE', word = 'VÍDEO NOVO' }: { label?: string; word?: string }) {
  const f = useCurrentFrame(),
    p = pop(f, 18),
    r = ease(f, 41, 62);
  return (
    <div
      style={{
        ...at(114, 490, 492, 418),
        transform: `perspective(1300px) rotateY(18deg) rotateZ(${-14 + 7 * p + Math.cos(f / 13) * 2}deg) scale(${p})`,
        opacity: A(f / 4),
        transformOrigin: '50% 90%',
      }}
    >
      <div
        style={{
          ...all,
          background: '#fff0c7',
          border: '9px solid #1b1224',
          boxShadow: '0 11px #dfb78b,0 19px #241324,6px 25px 40px #3f18295e',
          borderRadius: 26,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            background: '#e93649',
            fontSize: 64,
            textAlign: 'center',
            letterSpacing: 5,
            height: 108,
            paddingTop: 12,
          }}
        >
          {word}
        </div>
        <div style={{ fontSize: 188, textAlign: 'center', lineHeight: '290px', color: ink }}>{label}</div>
        <div style={{ ...all, backgroundImage: grain }} />
      </div>
      <div
        style={{
          ...at(9, 116, 474, 286),
          background: '#fff5d9',
          borderRadius: '0 0 20px 20px',
          transformOrigin: 'top',
          transform: `perspective(760px) rotateX(${-172 * r}deg)`,
          backfaceVisibility: 'hidden',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            ...at(95, 46, 278, 192),
            background: red,
            borderRadius: 57,
            boxShadow: '4px 10px #861732',
          }}
        >
          <div
            style={{
              ...at(110, 42, 91, 100),
              clipPath: 'polygon(0 0,100% 50%,0 100%)',
              background: '#fff4d9',
            }}
          />
        </div>
        <div style={{ ...all, backgroundImage: grain }} />
      </div>
      {seq(5, (i) => (
        <div
          style={{ ...at(57 + 89 * i, -35, 29, 78), border: '6px solid ' + ink, borderRadius: 16 }}
          className="gold"
        />
      ))}
      <svg width="570" height="500" style={{ position: 'absolute', left: -40, top: -40 }}>
        <path
          d="M65 407 Q244 434 510 392 Q272 404 156 433"
          fill="none"
          stroke="#e2223a"
          strokeWidth="12"
          strokeDasharray={920}
          strokeDashoffset={920 * (1 - ease(f, 62, 81))}
        />
      </svg>
    </div>
  );
}
export function Release() {
  return (
    <Character cut={114}>
      <Film dark={0.45} />
      <Sequence from={7} durationInFrames={117} name="Folhinha • lançamento">
        <Calendar />
      </Sequence>
    </Character>
  );
}
function Firework({ x, y, from, tone }: { x: number; y: number; from: number; tone: string }) {
  const t = useCurrentFrame() - from;
  if (t < 0 || t > 44) return null;
  const u = 1 - (1 - t / 45) ** 3;
  return (
    <svg style={{ ...at(x - 285, y - 285, 570, 570) }}>
      {seq(22, (i) => {
        const r = 210 * (0.65 + 0.47 * seed(i + 18));
        return (
          <g transform={`translate(285 ${285 + t * t * 0.033}) rotate(${(360 * i) / 22})`}>
            <path
              d={`M${r * u} 0h-${Math.min(r * u, 4 + (0.98 - u) * 47)}`}
              stroke={tone}
              fill="none"
              strokeWidth={4}
              opacity={1 - t / 45}
            />
            <circle cx={r * u} cy={0} r={7 * (1 - t / 45)} fill="#fff4cf" />
          </g>
        );
      })}
    </svg>
  );
}
export const Christmas = () => {
  const f = useCurrentFrame();
  return (
    <Character cut={238}>
      <Film dark={0.27} />
      <Lights />
      <Dust count={48} snow />
      {seq(2, (i) => (
        <Glint
          size={96}
          x={i ? 1100 : 126}
          y={i ? 268 : 726}
          scale={pop(f - 7 - i * 6) * (0.76 + 0.34 * Math.cos(0.15 * f + i))}
        />
      ))}
    </Character>
  );
};
export const Year = () => {
  const f = useCurrentFrame();
  return (
    <Fill>
      <City pan={82 - f * 1.15} />
      <div
        style={{
          ...all,
          transform: `rotate(${3.5 - 3 * ease(f, 0, 42)}deg) scale(${1 + 0.04 * ease(f, 0, 80)})`,
        }}
      >
        <Monitor cut={320} y={509} w={1474} crop={1} tilt={12 - 17 * ease(f, 0, 110)}>
          {seq(2, (i) => (
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: '13%',
                ...(i ? { right: 0 } : { left: 0 }),
                background: '#131024',
                borderInline: '3px solid #ad824b',
              }}
            >
              {seq(4, (j) => (
                <Glint
                  x={i ? 77 : 114}
                  y={125 + j * 201}
                  size={36 + j * 4}
                  scale={0.8 + 0.3 * Math.cos(f / 6 + j)}
                />
              ))}
            </div>
          ))}
        </Monitor>
      </div>
      <Firework x={282} y={260} from={12} tone="#ffda6a" />
      <Firework x={1582} y={320} from={30} tone="#7bfff5" />
      <Firework x={256} y={731} from={46} tone="#ffa570" />
      <Firework x={1660} y={645} from={67} tone="#fcdd79" />
      <Dust count={46} snow />
    </Fill>
  );
};
export function Thanks() {
  const f = useCurrentFrame();
  return (
    <Character cut={442}>
      <Film dark={0.32} />
      <svg style={all} viewBox="0 0 1920 1080">
        {seq(14, (i) => {
          const r = f - 9 - ((i * 19) % 87);
          if (r < 0 || r > 86) return null;
          const k = r / 86,
            x = 960 + (i % 2 ? 1 : -1) * (139 + (227 + seed(i) * 455) * Math.sin(k * 2.35));
          return (
            <path
              d="M0 12h-4V8h-4V4h-4V0h-4v-12h4v-4h8v4H4v-4h8v4h4V0h-4v4H8v4H4v4Z"
              fill={i % 3 ? '#fc264c' : '#ffcf52'}
              stroke="#2a1632"
              strokeWidth={2.3}
              opacity={1 - ease(k, 0.76, 1)}
              transform={`translate(${x},${815 - 800 * k}) rotate(${18 * Math.sin(i + f / 21)}) scale(${(0.9 + 1.9 * seed(9 + i)) * pop(r, 12)})`}
            />
          );
        })}
      </svg>
    </Character>
  );
}
function Sticker({ x, y, delay, heart = false }: { x: number; y: number; delay: number; heart?: boolean }) {
  const f = useCurrentFrame() - delay;
  return (
    <svg
      viewBox="0 0 240 220"
      style={{
        ...at(x, y, 226, 208),
        transform: `rotate(${(heart ? 1 : -1) * (14 + Math.sin(f * 0.09) * 6)}deg) scale(${pop(f)})`,
      }}
    >
      <path
        d="M34 23H206Q227 23 227 54L218 137Q217 158 184 156H120L68 205 69 155H40Q15 155 15 130V58Q15 23 34 23Z"
        stroke="#261229"
        strokeWidth="10"
        fill={heart ? red : '#ffedba'}
      />
      {heart ? (
        <path d="M119 66C54 -3 23 75 118 131C205 67 180 7 119 66Z" fill="#fff5d9" />
      ) : (
        seq(3, (i) => <circle cx={64 + i * 55} cy={91 + 7 * Math.sin(0.18 * f - i)} r={16} fill={ink} />)
      )}
    </svg>
  );
}
export const Chat = () => (
  <Fill>
    <City />
    <Monitor cut={590} w={1420} crop={1.24} tilt={-7} y={524} />
    <Sticker delay={20} x={174} y={620} />
    <Sticker delay={37} x={1515} y={149} heart />
    <Dust />
  </Fill>
);
export const Projector = () => {
  const f = useCurrentFrame();
  const k = ease(f, 96, 124);
  return (
    <Character cut={728}>
      <Film dark={0.55} />
      {f > 47 && (
        <div
          style={{
            ...at(82, 473, 447, 321),
            transform: `perspective(900px) rotateY(20deg) rotate(-11deg) scale(${pop(f - 48)})`,
          }}
        >
          <div
            style={{
              ...at(0, 87, 447, 220),
              background: '#19172b',
              border: '8px solid #fff1ce',
              borderRadius: 12,
              boxShadow: '6px 15px 0 #300f27',
              textAlign: 'center',
              paddingTop: 13,
              fontSize: 116,
              letterSpacing: 5,
              color: '#ffce55',
            }}
          >
            BORA!
          </div>
          {seq(2, (i) => (
            <div
              style={{
                ...at(-5, i ? 83 : 17, 458, 62),
                border: '6px solid #191326',
                background: 'repeating-linear-gradient(125deg,#fff3d1 0px 35px,#24182e 36px 71px)',
                transformOrigin: 'left bottom',
                transform: `rotate(${i ? 0 : -22 + 22 * ease(f, 77, 84)}deg)`,
              }}
            />
          ))}
        </div>
      )}
      <Shutter k={k} />
    </Character>
  );
};

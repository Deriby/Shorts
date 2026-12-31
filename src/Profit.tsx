import React from 'react';
import { AbsoluteFill as Fill, Sequence, useCurrentFrame, Img, staticFile } from 'remotion';
import { Beam, Desk } from './Case';
import { Sleeve, Fact } from './Records';
import {
  at,
  all,
  grain,
  seq,
  seed,
  C,
  ink,
  mint,
  red,
  City,
  Dust,
  Deco,
  Film,
  Footage,
  Monitor,
  Shutter,
  Glint,
  Character,
  A,
  ease,
  pop,
} from './World';

function Pin({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  const f = useCurrentFrame() - delay;
  return (
    <div
      style={{
        ...at(x - 28, y - 28, 56, 56),
        background: 'radial-gradient(circle at 30% 24%,#fffcb4,#f5263d 21%,#bb102b 49%,#590a28 74%)',
        border: '4px solid #341224',
        borderRadius: '50%',
        boxShadow: '8px 15px 9px #26051a9a',
        transform: `scale(${pop(f, 9)})`,
      }}
    />
  );
}
export const Board = () => {
  const t = useCurrentFrame(),
    drop = pop(t - 25, 25);
  return (
    <Character cut={1996}>
      <Film dark={0.44} />
      <div
        style={{
          ...at(94, 645, 423, 338),
          transformOrigin: '50% 40px',
          transform: `rotate(${-14 + 9 * Math.sin(t * 0.08) * Math.exp(-t / 84)}deg) scale(${drop})`,
          background: '#ffebba',
          boxShadow: '8px 17px 21px #19081799',
          padding: '23px 23px 0',
        }}
      >
        <div style={{ position: 'relative', height: 213, overflow: 'hidden' }}>
          <Img src={staticFile('Venus.jpg')} style={{ ...at(0, -38, 377, 388) }} />
        </div>
        <div style={{ color: ink, fontSize: 51, textAlign: 'center', lineHeight: '97px' }} className="pen">
          Venus Nova
        </div>
      </div>
      <svg style={all} viewBox="0 0 1920 1080">
        {['#5f0923', '#f71c3c'].map((s, i) => (
          <path
            key={s}
            d="M305 680Q455 846 652 865L1009 733"
            stroke={s}
            transform={`translate(0 ${i ? 0 : 5})`}
            fill="none"
            strokeWidth="14"
            pathLength={1}
            strokeDasharray="1 2"
            strokeDashoffset={1 - ease(t, 49, 112)}
          />
        ))}
      </svg>
      <div
        style={{
          ...at(664, 761, 530, 204),
          background: '#ffdb7e',
          boxShadow: '0 12px 26px #31162088',
          transform: `rotate(5deg) scale(${pop(t - 106)})`,
          color: '#32192a',
          textAlign: 'center',
          fontSize: 91,
          paddingTop: 29,
        }}
      >
        <div style={{ ...all, backgroundImage: grain }} />
        <span className="pen" style={{ position: 'relative' }}>
          EMPRESA
        </span>
      </div>
      <Pin x={305} y={680} delay={43} />
      <Pin x={1009} y={729} delay={105} />
      <Pin x={815} y={796} delay={110} />
    </Character>
  );
};
export function Thinking() {
  const t = useCurrentFrame();
  return (
    <Character cut={2216}>
      <Film dark={0.52} />
      <div
        style={{
          ...at(57, 204, 659, 340),
          transformOrigin: '93% 76%',
          transform: `scale(${pop(t - 15)}) rotate(-6deg)`,
        }}
      >
        <svg style={all} viewBox="0 0 660 340">
          <path
            d="M70 207C-42 136 94 12 153 53C204 -12 306 17 333 50C453 -17 554 84 492 139C583 192 494 259 415 243C381 315 244 319 198 264C137 299 66 264 70 207Z"
            fill="#fff0d2"
            stroke={ink}
            strokeWidth="12"
          />
          <circle cx="528" cy="265" r="36" fill="#fff0d2" stroke={ink} strokeWidth="11" />
          <circle cx="611" cy="309" r="19" fill="#fff0d2" stroke={ink} strokeWidth="9" />
        </svg>
        {seq(3, (i) => (
          <div
            key={i}
            style={{
              ...at(138 + 101 * i, 19, 98, 198),
              fontSize: 171,
              transform: `scale(${pop(t - 31 - i * 8)}) rotate(${(i - 1) * 14}deg)`,
              textAlign: 'center',
              color: '#36b183',
              WebkitTextStroke: '6px #191529',
              textShadow: '2px 9px #223344',
            }}
            className="pen"
          >
            $
          </div>
        ))}
      </div>
    </Character>
  );
}
function Coin({ i }: { i: number }) {
  const t = useCurrentFrame() - i * 3.5;
  const side = i % 2 ? 1 : -1;
  if (t < 0) return null;
  const x = (t * 0.018) % 1;
  const w = 102 + seed(i + 170) * 93;
  return (
    <div
      className="gold"
      style={{
        ...at(893 + side * (358 + seed(i) * 423 + 157 * x), -216 + 1396 * x * x, w, w),
        textAlign: 'center',
        fontSize: w * 0.715,
        lineHeight: `${w * 0.87}px`,
        paddingTop: 3,
        color: '#994620',
        borderRadius: '50%',
        border: '6px solid #ffdd7f',
        boxShadow: 'inset 0 0 0 6px #b5621c,0 11px 0 #572427,7px 14px 28px #110b16ad',
        transform: `rotate(${x * 173 + i * 20}deg) scaleX(${0.095 + 0.9 * Math.abs(Math.cos(i + t / 8))})`,
      }}
    >
      $
    </div>
  );
}
export const Profit = () => {
  const f = useCurrentFrame();
  const k = ease(f, 0, 58);
  return (
    <Fill>
      <City pan={-134 + f * 1.2} />
      <div style={{ ...all, transform: `rotate(${5 - 7 * k}deg) scale(${0.91 + k * 0.1})` }}>
        <Monitor cut={2308} w={1390} tilt={-14 + 14 * k} y={503} crop={1.05}>
          {seq(2, (i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: '11%',
                ...(i ? { left: 0 } : { right: 0 }),
                background: '#0c101c',
              }}
            />
          ))}
        </Monitor>
      </div>
      {seq(22, (i) => (
        <Coin i={i} />
      ))}
      <Film dark={0.56} />
    </Fill>
  );
};

export const Silence = () => {
  const t = useCurrentFrame(),
    iris = ease(t, 46, 84);
  return (
    <Fill style={{ background: '#0c0a16' }}>
      <Footage cut={2410} />
      {seq(2, (i) => (
        <Beam x={i ? 1520 : 361} deg={(i ? 1 : -1) * (21 + 5 * iris)} amount={0.18 * (1 - iris)} />
      ))}
      <div
        style={{
          ...all,
          background: `radial-gradient(circle at 46.5% 24%,transparent ${Math.max(0, 577 - iris * 611)}px,rgba(8,5,16,0.92) ${Math.max(5, 680 - iris * 673)}px)`,
          opacity: 0.47 + 0.52 * ease(t, 15, 58),
        }}
      />
      <Film />
      <Dust count={18} />
    </Fill>
  );
};
export const Shock = () => {
  const t = useCurrentFrame();
  return (
    <Fill>
      <Footage cut={2498} />
      <svg style={all} viewBox="0 0 1920 1080">
        {seq(50, (i) => (
          <g transform={`translate(960 532) rotate(${i * 7.2})`}>
            <path
              d={`M-${9 + seed(i) * 16} 1380H27L0 ${1290 - (613 + 158 * seed(i + 9) + 56 * Math.cos(i + t * 0.3)) * ease(t, 0, 7)}Z`}
              fill={i % 3 ? '#fffcdf' : '#ffd97c'}
              opacity={0.7 + seed(i) * 0.28}
            />
          </g>
        ))}
      </svg>
      <Shutter k={ease(t, 66, 78)} />
    </Fill>
  );
};
export function Finale() {
  const f = useCurrentFrame(),
    rise = ease(f, 0, 72);
  const t = f - 51;
  return (
    <Fill>
      <City dolly={0.46 * rise} pan={65 - 144 * rise} />
      <Beam x={300} deg={-34 + 28 * rise} />
      <Beam x={1650} deg={37 - rise * 32} />
      <div
        style={{
          ...all,
          transform: `perspective(2100px) rotateX(${32 - 32 * rise}deg) rotateY(${-16 + 16 * rise}deg) translateY(${540 - 540 * rise}px) scale(${0.63 + 0.39 * rise})`,
        }}
      >
        <div
          style={{
            ...at(472, 820, 975, 965),
            background: 'repeating-linear-gradient(90deg,#0d1223 0 22px,#254251 22px 31px,#1c3649 31px 35px)',
            border: '15px solid #0b0e23',
          }}
        />
        {seq(2, (i) => (
          <div
            key={i}
            style={{ ...at(i ? 1515 : 41, 329, 365, 440), transform: i ? 'none' : 'rotateY(180deg)' }}
          >
            {seq(5, (j) => (
              <div
                key={j}
                className="gold"
                style={{
                  ...at(0, j * 83, 356 - 36 * j, 54),
                  clipPath: 'polygon(0 0,100% 0,84% 100%,0 100%)',
                }}
              />
            ))}
          </div>
        ))}
        <Deco bulbs style={{ ...at(271, 151, 1378, 784) }}>
          <Sequence durationInFrames={124} layout="none">
            <Footage cut={2576} style={{ transform: 'scale(1.016)' }} />
          </Sequence>
          <Sequence from={124} layout="none">
            <Footage src="Ato1.mp4" cut={0} style={{ transform: 'scale(1.016)' }} />
          </Sequence>
          <div style={{ ...all, overflow: 'hidden' }}>
            {seq(16, (i) => {
              const off = pop(t - i * 2.55 + 12, 12);
              return (
                <div
                  key={i}
                  style={{
                    ...at(82.9 * i, 0, 85, 730),
                    background: 'linear-gradient(90deg,#18152e,#2a4053,#1a2236 84%,#0d0c19)',
                    transform: `perspective(500px) rotateY(${Math.min(1, off) * 89}deg)`,
                    opacity: 1 - ease(off, 0.86, 1),
                    borderBlock: '15px solid #d79042',
                    borderInline: '2px solid #c38a44',
                  }}
                >
                  {seq(3, (j) => (
                    <div
                      key={j}
                      style={{
                        ...at(0, 281 + j * 62, 82, 21),
                        background: '#ffa948',
                        boxShadow: '0 0 18px #fe8121',
                        opacity: 0.35 + 0.65 * ease(f, i + 8, i + 12),
                      }}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </Deco>
        {seq(2, (i) => (
          <Glint x={i ? 1641 : 272} y={i ? 920 : 152} scale={pop(f - 62 - i * 15)} size={160} />
        ))}
      </div>
      <Film dark={0.6} />
      <Dust count={50} />
      <Shutter k={1 - ease(f, 0, 20)} />
    </Fill>
  );
}

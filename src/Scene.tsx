import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { Video } from '@remotion/media';
import { shoot, Plane, radians } from './Motion';
export function look(p: Plane): React.CSSProperties {
  const r = radians(p.angle),
    c = Math.cos(r),
    s = Math.sin(r);
  return {
    position: 'absolute',
    left: p.x - p.w / 2,
    top: p.y - p.h / 2,
    width: p.w,
    height: p.h,
    opacity: p.alpha,
    transformOrigin: '50% 50%',
    transform:
      'matrix3d(' + [c, s, 0, p.yaw / p.w, -s, c, 0, p.pitch / p.h, 0, 0, 1, 0, 0, 0, 0, 1].join(',') + ')',
  };
}
export function Scene({
  id,
  act,
  trim,
  shift,
  length,
}: {
  id: number;
  act: number;
  trim: number;
  shift: number;
  length: number;
}) {
  const f = useCurrentFrame() + shift;
  const planes = shoot(id, f, length);
  return (
    <AbsoluteFill style={{ background: '#110f20' }}>
      {planes.map((p, j) =>
        p.file === 'take' ? (
          <div key="filme" style={{ ...look(p), overflow: 'hidden', background: '#100d20' }}>
            <Video
              name="Edição do autor"
              muted
              trimBefore={trim}
              src={staticFile('Ato' + act + '.mp4')}
              style={{
                position: 'absolute',
                clipPath: p.gate ? 'inset(0 ' + 50 * (1 - (p.gate || 1) * (p.crop || 1)) + '%)' : undefined,
                width: 100 / (p.crop || 1) + '%',
                height: 100 / (p.crop || 1) + '%',
                left: 50 - 50 / (p.crop || 1) + '%',
                top: 50 - (100 * (p.cy || 0.5)) / (p.crop || 1) + '%',
              }}
              objectFit="fill"
            />
          </div>
        ) : (
          <Img
            key={p.file + j}
            src={staticFile((p.file === 'Plano2' ? '' : 'art/') + p.file + '.png')}
            style={look(p)}
          />
        ),
      )}
    </AbsoluteFill>
  );
}

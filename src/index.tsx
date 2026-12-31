import { Trilha } from './Trilha';
import React from 'react';
import { AbsoluteFill, Composition, Sequence, Track, registerRoot, staticFile } from 'remotion';
import { Audio, Video } from '@remotion/media';
import { RayGunn } from './RayGunn';
import '@fontsource/anton/latin-400.css';
import '@fontsource/dm-serif-display/latin-400.css';
import '@fontsource/space-mono/latin-700.css';
import '@fontsource/permanent-marker/latin-400.css';
import './palette.css';

const Base = () => (
  <AbsoluteFill>
    <Track name="Edição do autor • câmera estável">
      <Sequence name="Abertura" durationInFrames={2700}>
        <Video src={staticFile('Edicao.mp4')} muted />
      </Sequence>
      <Sequence name="I" from={2700} durationInFrames={11400}>
        <Video src={staticFile('Ato1.mp4')} muted />
      </Sequence>
      <Sequence name="II" from={14100} durationInFrames={12500}>
        <Video src={staticFile('Ato2.mp4')} muted />
      </Sequence>
      <Sequence name="III" from={26600} durationInFrames={12903}>
        <Video src={staticFile('Ato3.mp4')} muted />
      </Sequence>
    </Track>
    <Audio name="Voz e efeitos • 48 kHz" src={staticFile('Voz_e_efeitos.wav')} />
    <Trilha />
  </AbsoluteFill>
);

const Studio = () => (
  <>
    <Composition
      component={RayGunn}
      id="Metropia"
      width={1920}
      height={1080}
      fps={60}
      durationInFrames={39503}
    />
    <Composition component={Base} id="Antes" width={1920} height={1080} fps={60} durationInFrames={39503} />
  </>
);
registerRoot(Studio);

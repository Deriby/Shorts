import { Trilha } from './Trilha';
import { Cases } from './Cuts';
import { Board, Thinking, Profit, Silence, Shock, Finale } from './Profit';
import { Reverse, Sales, Lift, Success } from './Records';
import { Cinema, Singer, News, Burnt, Career, Cat } from './Case';
import React from 'react';
import { AbsoluteFill, staticFile, Sequence, Track } from 'remotion';
import { Audio } from '@remotion/media';
import { Roof, Release, Christmas, Year, Thanks, Chat, Projector } from './Holiday';

export const RayGunn = () => (
  <AbsoluteFill style={{ backgroundColor: '#101321' }}>
    <Audio name="Voz e efeitos do autor • edição do autor" src={staticFile('Voz_e_efeitos.wav')} />
    <Trilha />
    <Track name="Metrópia">
      <Sequence name="Fachada • Estúdio do Dery" from={0} durationInFrames={114}>
        <Roof />
      </Sequence>
      <Sequence name="Lançamento" from={114} durationInFrames={124}>
        <Release />
      </Sequence>
      <Sequence name="Natal" from={238} durationInFrames={82}>
        <Christmas />
      </Sequence>
      <Sequence name="Ano novo" from={320} durationInFrames={122}>
        <Year />
      </Sequence>
      <Sequence name="Agradecimento" from={442} durationInFrames={148}>
        <Thanks />
      </Sequence>
      <Sequence name="Comentários" from={590} durationInFrames={138}>
        <Chat />
      </Sequence>
      <Sequence name="Claquete" from={728} durationInFrames={126}>
        <Projector />
      </Sequence>
      <Sequence name="Projetor • Netflix" from={854} durationInFrames={138}>
        <Cinema />
      </Sequence>
      <Sequence name="Teatro • Venus Nova" from={992} durationInFrames={164}>
        <Singer />
      </Sequence>
      <Sequence name="Edição extra" from={1156} durationInFrames={94}>
        <News />
      </Sequence>
      <Sequence name="O marido" from={1250} durationInFrames={124}>
        <Burnt />
      </Sequence>
      <Sequence name="Carreira" from={1374} durationInFrames={114}>
        <Career />
      </Sequence>
      <Sequence name="Será?" from={1488} durationInFrames={70}>
        <Cat />
      </Sequence>
      <Sequence name="Pelo contrário" from={1558} durationInFrames={76}>
        <Reverse />
      </Sequence>
      <Sequence name="Venus Rising • pré-vendas" from={1634} durationInFrames={178}>
        <Sales />
      </Sequence>
      <Sequence name="A virada" from={1812} durationInFrames={114}>
        <Lift />
      </Sequence>
      <Sequence name="Sucesso" from={1926} durationInFrames={70}>
        <Success />
      </Sequence>
      <Sequence name="Pistas • cantora e empresa" from={1996} durationInFrames={220}>
        <Board />
      </Sequence>
      <Sequence name="O cálculo" from={2216} durationInFrames={92}>
        <Thinking />
      </Sequence>
      <Sequence name="A vantagem" from={2308} durationInFrames={102}>
        <Profit />
      </Sequence>
      <Sequence name="Luz de palco" from={2410} durationInFrames={88}>
        <Silence />
      </Sequence>
      <Sequence name="Reação" from={2498} durationInFrames={78}>
        <Shock />
      </Sequence>
      <Sequence name="Letreiro • Ray Gunn" from={2576} durationInFrames={172}>
        <Finale />
      </Sequence>
    </Track>
    <Cases />
  </AbsoluteFill>
);

import React from 'react';
import { Sequence, Track, staticFile } from 'remotion';
import { Audio } from '@remotion/media';

// Tempos a 60 fps. O ponto de saída é exclusivo. Os dois trechos finais se sobrepõem.
export const trilha = [
  {
    musica: 'm00.mp3',
    titulo: 'Terraria Music - Underground (128)',
    de: 0,
    ate: 1362,
    entrada: 36,
    dB: -10.0,
    fadeIn: 0,
    fadeOut: 0,
  },
  {
    musica: 'm03.mp3',
    titulo: 'stardew-valley-ost-fun-festival-128-ytshorts.savetube.me',
    de: 1362,
    ate: 2552,
    entrada: 0,
    dB: -7.0,
    fadeIn: 0,
    fadeOut: 43,
  },
  {
    musica: 'm05.mp3',
    titulo: 'Shenmue Music_ FREE 1 (128  kbps)',
    de: 2552,
    ate: 3820,
    entrada: 44,
    dB: -8.0,
    fadeIn: 0,
    fadeOut: 0,
  },
  {
    musica: 'm11.mp3',
    titulo: 'Bully Wildstyle [Build-Up Mix] [Bully] (128)',
    de: 3820,
    ate: 6646,
    entrada: 0,
    dB: -14.0,
    fadeIn: 0,
    fadeOut: 30,
  },
  {
    musica: 'm17.mp3',
    titulo: 'Herd Game - The Legend of Zelda_ Twilight Princess',
    de: 6646,
    ate: 8341,
    entrada: 206,
    dB: -10.0,
    fadeIn: 21,
    fadeOut: 74,
  },
  {
    musica: 'm06.mp3',
    titulo: 'Ragnarok Soundtrack Main Theme',
    de: 8347,
    ate: 9564,
    entrada: 1403,
    dB: -8.0,
    fadeIn: 0,
    fadeOut: 103,
  },
  {
    musica: 'm07.mp3',
    titulo: 'power-rangers-lightspeed-rescue-ps1-level-5-theme-128-ytshorts.savetube.me',
    de: 9564,
    ate: 11473,
    entrada: 475,
    dB: -13.0,
    fadeIn: 85,
    fadeOut: 45,
  },
  {
    musica: 'm09.mp3',
    titulo: 'Title Theme - The Legend of Zelda_ Majora s Mask OST _ Remastered_1734543678484',
    de: 11473,
    ate: 14295,
    entrada: 0,
    dB: -10.0,
    fadeIn: 53,
    fadeOut: 381,
  },
  {
    musica: 'm01.mp3',
    titulo: 'KH2 OST 46- A Walk in Andante_1734541687276',
    de: 14295,
    ate: 16220,
    entrada: 73,
    dB: -15.0,
    fadeIn: 0,
    fadeOut: 135,
  },
  {
    musica: 'm10.mp3',
    titulo: 'KH2 OST 41- The Underworld_1734541606672',
    de: 16220,
    ate: 18837,
    entrada: 53,
    dB: -12.0,
    fadeIn: 80,
    fadeOut: 73,
  },
  {
    musica: 'm12.mp3',
    titulo: 'Bully soundtrack-Halloween(Version 2)',
    de: 18837,
    ate: 22634,
    entrada: 0,
    dB: -10.0,
    fadeIn: 95,
    fadeOut: 49,
  },
  {
    musica: 'm13.mp3',
    titulo: 'Bully OST 152 - Fight Variation 1',
    de: 22634,
    ate: 24094,
    entrada: 0,
    dB: -10.0,
    fadeIn: 0,
    fadeOut: 0,
  },
  {
    musica: 'm08.mp3',
    titulo: 'Bully OST 129 - Detention',
    de: 24094,
    ate: 28242,
    entrada: 0,
    dB: -10.0,
    fadeIn: 0,
    fadeOut: 46,
  },
  {
    musica: 'm15.mp3',
    titulo: 'Bully OST 113 - Action',
    de: 28324,
    ate: 33088,
    entrada: 0,
    dB: -4.0,
    fadeIn: 0,
    fadeOut: 0,
  },
  {
    musica: 'm14.mp3',
    titulo: 'Bully OST 039 - Foot Stealth',
    de: 33088,
    ate: 35989,
    entrada: 0,
    dB: -8.0,
    fadeIn: 0,
    fadeOut: 0,
  },
  {
    musica: 'm16.mp3',
    titulo: 'Bully OST 010 - Fun',
    de: 35989,
    ate: 38619,
    entrada: 0,
    dB: -8.0,
    fadeIn: 0,
    fadeOut: 0,
  },
  {
    musica: 'm18.mp3',
    titulo: 'Bully OST 142 - Vendetta Preppies',
    de: 38607,
    ate: 38664,
    entrada: 4212,
    dB: 0,
    fadeIn: 0,
    fadeOut: 18,
  },
  {
    musica: 'm18.mp3',
    titulo: 'Bully OST 142 - Vendetta Preppies',
    de: 38646,
    ate: 39475,
    entrada: 3383,
    dB: 0,
    fadeIn: 11,
    fadeOut: 0,
  },
];
export function Trilha() {
  return (
    <Track name="Músicas do Filmora">
      {trilha.map(({ musica, titulo, de, ate, entrada, dB, fadeIn, fadeOut }) => {
        const duracao = ate - de;
        const ganho = 10 ** (dB / 20);
        return (
          <Sequence key={de} name={titulo} from={de} durationInFrames={duracao}>
            <Audio
              src={staticFile('trilha/' + musica)}
              trimBefore={entrada}
              volume={(f) =>
                ganho *
                Math.max(0, Math.min(1, fadeIn ? f / fadeIn : 1, fadeOut ? (duracao - f) / fadeOut : 1))
              }
            />
          </Sequence>
        );
      })}
    </Track>
  );
}

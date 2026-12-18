import { useEffect, useState } from 'react';
import './intro.css';

export const introConfig = {
  name: 'NGUYEN HO VINH HIEN',
  nickname: 'KAYKAY',
  portraitDesktop: '1.jpg',
  portraitMobile: '2.jpg',
  portraitFallback: 'portrait.jpg',
  // Opening, name, repeated text, zoom, counter, portrait (milliseconds).
  durations: [260, 180, 180, 200, 200, 550],
  counterStart: 959,
  counterEnd: 99999999,
};

const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

export function formatCounter(value: number) {
  return String(Math.floor(value)).padStart(8, '0').match(/.{2}/g)!.join(':');
}

export default function Intro({ onFinish }: { onFinish: () => void }) {
  const [scene, setScene] = useState(0);
  const [count, setCount] = useState(introConfig.counterStart);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let id = 0;
    let current = 0;
    let started = performance.now();
    let counterFinished = false;

    const tick = (now: number) => {
      const elapsed = now - started;
      const duration = introConfig.durations[current];

      if (current === 4 && !counterFinished) {
        if (elapsed >= duration) {
          // Show the final value for one rendered frame, then advance.
          setCount(introConfig.counterEnd);
          counterFinished = true;
        } else {
          const progress = Math.max(0, elapsed / Math.max(1, duration));
          setCount(introConfig.counterStart +
            (introConfig.counterEnd - introConfig.counterStart) * progress);
        }
      } else if (elapsed >= duration) {
        if (current === introConfig.durations.length - 1) {
          onFinish();
          return;
        }
        current += 1;
        started = now;
        setScene(current);
      }

      id = requestAnimationFrame(tick);
    };

    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [onFinish]);

  const words = introConfig.name.split(' ');
  const name = (
    <>
      <span className="name-line">{words.slice(0, 2).join(' ')}</span>{' '}
      <span className="name-line">{words.slice(2).join(' ')}</span>
    </>
  );

  return (
    <div className={`intro-sequence scene-${scene}`}>
      {/* Load the responsive photograph from the beginning, not at reveal time. */}
      <picture className={`reveal-picture ${scene === 5 ? 'is-visible' : ''}`}>
        {!imageFailed && (
          <source media="(max-width: 767px)" srcSet={asset(introConfig.portraitMobile)} />
        )}
        <img
          className="reveal-photo"
          src={asset(imageFailed ? introConfig.portraitFallback : introConfig.portraitDesktop)}
          alt=""
          onError={() => setImageFailed(true)}
          decoding="async"
        />
      </picture>

      {scene === 0 && <div className="opening-name">{name}</div>}
      {scene === 1 && <div className="nickname">{introConfig.nickname}</div>}
      {scene === 2 && (
        <div className="repeat-name">
          {Array.from({ length: 5 }, (_, i) => <div key={i}>{introConfig.nickname}</div>)}
        </div>
      )}
      {scene === 3 && (
        <div className="zoom-name">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i}>{introConfig.nickname} {introConfig.nickname}</div>
          ))}
        </div>
      )}
      {scene === 4 && <div className="counter" aria-hidden="true">{formatCounter(count)}</div>}
      {scene === 5 && (
        <>
          <div className="reveal-grain" />
          <div className="outline-name">{name}</div>
        </>
      )}
    </div>
  );
}

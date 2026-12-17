import { useEffect } from 'react';
import styles from './CursorTrail.module.css';

export function CursorTrail() {
  useEffect(() => {
    let lastTime = 0;

    const handleMove = (event: MouseEvent): void => {
      const now = performance.now();
      // Не чаще одной частицы в 40 мс, чтобы страница не тормозила
      if (now - lastTime < 40) {
        return;
      }
      lastTime = now;

      const particle = document.createElement('div');
      particle.className = styles.particle;
      particle.style.left = `${event.clientX}px`;
      particle.style.top = `${event.clientY}px`;
      particle.addEventListener('animationend', () => {
        particle.remove();
      });
      document.body.appendChild(particle);
    };

    document.addEventListener('mousemove', handleMove);
    return () => {
      document.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return null;
}
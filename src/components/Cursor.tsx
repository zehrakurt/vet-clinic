'use client';
import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (dot.current && circle.current) {
        dot.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
        circle.current.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <>
      <div id="custom-cursor" ref={dot}></div>
      <div id="custom-cursor-follower" ref={circle}></div>
    </>
  );
}

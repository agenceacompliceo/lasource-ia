'use client';
import { useEffect, useRef } from 'react';

// Particules du hero — logique identique à la référence (110 points, liens oranges,
// interaction souris sur #heroEl).
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const C = ref.current;
    if (!C) return;
    const ctx = C.getContext('2d');
    if (!ctx) return;
    let W = 0, H = 0, raf = 0;
    const pts: { x: number; y: number; vx: number; vy: number; r: number; ci: number }[] = [];
    const mouse = { x: -999, y: -999 };
    function rsz() { if (!C) return; W = C.width = C.offsetWidth; H = C.height = C.offsetHeight; }
    rsz();
    window.addEventListener('resize', rsz);
    const hero = document.getElementById('heroEl');
    const onMove = (e: MouseEvent) => {
      if (!C) return;
      const r = C.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    hero?.addEventListener('mousemove', onMove);
    for (let i = 0; i < 110; i++) pts.push({ x: Math.random() * 2000, y: Math.random() * 700, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: Math.random() * 1.6 + 0.4, ci: i });
    const CL = ['#EE6C29', '#D2551B', '#7AA6B3', '#F59E5C', '#E0992B', '#9CC0CA'];
    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 145) { ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.strokeStyle = 'rgba(238,108,41,' + (0.28 * (1 - d / 145)) + ')'; ctx.lineWidth = 0.9; ctx.stroke(); }
        }
      }
      pts.forEach((p) => {
        const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 200) { ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x, p.y); ctx.strokeStyle = 'rgba(245,158,92,' + (0.45 * (1 - d / 200)) + ')'; ctx.lineWidth = 1.3; ctx.stroke(); }
      });
      pts.forEach((p) => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 0.3, 0, Math.PI * 2);
        ctx.fillStyle = CL[p.ci % CL.length] + 'cc'; ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', rsz);
      hero?.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas id="cvs" ref={ref} />;
}

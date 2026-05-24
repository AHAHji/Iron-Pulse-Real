import { useEffect, useRef, useState } from 'react';

export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse((prev) => ({
        ...prev,
        targetX: e.clientX,
        targetY: e.clientY,
      }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle system
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      decay: number;
    }

    const particles: Particle[] = [];
    const maxParticles = 60;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: -Math.random() * 0.3 - 0.1,
        color: Math.random() > 0.5 ? '#00F0FF' : '#BD00FF',
        alpha: Math.random() * 0.5 + 0.1,
        decay: Math.random() * 0.002 + 0.001,
      });
    }

    // Grid coordinates
    const gridSpacing = 48;
    let gridOffset = 0;

    // Mouse interpolation state
    let currentMouseX = width / 2;
    let currentMouseY = height / 2;

    const render = () => {
      if (!ctx || !canvas) return;

      // Draw background
      ctx.fillStyle = '#050816';
      ctx.fillRect(0, 0, width, height);

      // Animate grid offset
      gridOffset = (gridOffset + 0.15) % gridSpacing;

      // Mouse smoothing lag
      currentMouseX += (mouse.targetX - currentMouseX) * 0.04;
      currentMouseY += (mouse.targetY - currentMouseY) * 0.04;

      // 1. Draw animated electric gradient nodes / background lighting orb
      const grad1 = ctx.createRadialGradient(
        width * 0.25 + Math.sin(Date.now() * 0.0002) * 200,
        height * 0.35 + Math.cos(Date.now() * 0.0003) * 150,
        50,
        width * 0.25,
        height * 0.35,
        600
      );
      grad1.addColorStop(0, 'rgba(0, 240, 255, 0.06)');
      grad1.addColorStop(0.5, 'rgba(189, 0, 255, 0.03)');
      grad1.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(
        width * 0.8 - Math.cos(Date.now() * 0.00025) * 150,
        height * 0.7 + Math.sin(Date.now() * 0.00015) * 100,
        50,
        width * 0.8,
        height * 0.7,
        800
      );
      grad2.addColorStop(0, 'rgba(255, 0, 122, 0.04)');
      grad2.addColorStop(0.4, 'rgba(189, 0, 255, 0.02)');
      grad2.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Mouse spotlight flare glow
      const mouseGrad = ctx.createRadialGradient(
        currentMouseX,
        currentMouseY,
        0,
        currentMouseX,
        currentMouseY,
        450
      );
      mouseGrad.addColorStop(0, 'rgba(0, 240, 255, 0.05)');
      mouseGrad.addColorStop(0.5, 'rgba(189, 0, 255, 0.02)');
      mouseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = mouseGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw subtle Perspective Cyber-Grid Overlay
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.lineWidth = 0.5;

      // Horizontal lines (slowly sliding down)
      for (let y = gridOffset; y < height; y += gridSpacing) {
        // Opacity drops on screen top/bottom to create futuristic cinematic vignette
        const opacity = Math.sin((y / height) * Math.PI) * 0.7;
        ctx.strokeStyle = `rgba(0, 240, 255, ${opacity * 0.025})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Vertical lines
      for (let x = 0; x < width; x += gridSpacing) {
        const opacity = Math.sin((x / width) * Math.PI) * 0.7;
        ctx.strokeStyle = `rgba(189, 0, 255, ${opacity * 0.022})`;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // 3. Draw and update Floating Dust Particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Reset if goes off screen
        if (p.x < 0 || p.x > width || p.y < 0) {
          p.x = Math.random() * width;
          p.y = height + 50;
          p.speedY = -Math.random() * 0.3 - 0.1;
        }

        // Mouse displacement effect
        const dx = currentMouseX - p.x;
        const dy = currentMouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p.x -= (dx / dist) * force * 0.8;
          p.y -= (dy / dist) * force * 0.8;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // 4. Draw noise texture overlay (subtle futuristic aesthetic)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.005)';
      for (let i = 0; i < 5000; i++) {
        const nx = Math.random() * width;
        const ny = Math.random() * height;
        ctx.fillRect(nx, ny, 1, 1);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mouse]);

  return (
    <canvas
      ref={canvasRef}
      id="ambient-background"
      className="fixed inset-0 -z-30 w-full h-full pointer-events-none select-none"
    />
  );
}

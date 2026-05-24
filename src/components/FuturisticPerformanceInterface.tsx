import { useEffect, useRef, useState } from 'react';

export default function FuturisticPerformanceInterface() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeSegment, setActiveSegment] = useState(0);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Mouse move listener within the specific 3D interface box
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseRef.current = {
        x,
        y,
        targetX: x,
        targetY: y,
      };
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  // Cycle interactive segments of HUD
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSegment((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = 460);
    let height = (canvas.height = 460);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        if (!canvas) continue;
        const rect = entry.contentRect;
        width = canvas.width = rect.width || 460;
        height = canvas.height = rect.height || 460;
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // 3D Point projection logic
    interface Point3D {
      x: number;
      y: number;
      z: number;
    }

    // Create rotating particle cloud sphere inside
    const spherePoints: Point3D[] = [];
    const sphereRadius = 100;
    const numPoints = 120;

    for (let i = 0; i < numPoints; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);

      spherePoints.push({
        x: sphereRadius * Math.sin(phi) * Math.cos(theta),
        y: sphereRadius * Math.sin(phi) * Math.sin(theta),
        z: sphereRadius * Math.cos(phi),
      });
    }

    // Interactive variables
    let angleX = 0.005;
    let angleY = 0.006;
    let angleZ = 0.003;

    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const render = () => {
      if (!ctx || !canvas) return;

      // Clear with slight trailing blend for cinematic motion trail
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Interpolate mouse coordinates (lag effect)
      smoothMouseX += (mouseRef.current.targetX - smoothMouseX) * 0.05;
      smoothMouseY += (mouseRef.current.targetY - smoothMouseY) * 0.05;

      const dynamicRate = Date.now() * 0.001;

      // Draw background cybernetic target crosshair
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 210, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([5, 15]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, 190, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Core biometric pulse wave background drawing
      ctx.strokeStyle = 'rgba(189, 0, 255, 0.1)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let r = 50; r < 200; r += 40) {
        ctx.arc(centerX, centerY, r + Math.sin(dynamicRate * 2 + r) * 6, 0, Math.PI * 2);
      }
      ctx.stroke();

      // Draw vertical and horizontal alignment lines with tech indicators
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(centerX - 230, centerY);
      ctx.lineTo(centerX + 230, centerY);
      ctx.moveTo(centerX, centerY - 230);
      ctx.lineTo(centerX, centerY + 230);
      ctx.stroke();

      // Dynamic rotation angle adjusted by mouse position
      const rotY = angleY + smoothMouseX * 0.0002;
      const rotX = angleX - smoothMouseY * 0.0002;

      // Projection camera focal distance
      const focalLength = 300;

      // Project and draw 3D Sphere Points
      spherePoints.forEach((p, idx) => {
        // Rotate 3D matrices
        // Y rotation
        let x1 = p.x * Math.cos(rotY) - p.z * Math.sin(rotY);
        let z1 = p.x * Math.sin(rotY) + p.z * Math.cos(rotY);

        // X rotation
        let y2 = p.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = p.y * Math.sin(rotX) + z1 * Math.cos(rotX);

        // Save position back slowly to animate infinite spin
        p.x = x1;
        p.y = y2;
        p.z = z2;

        // Perspective projections
        const scale = focalLength / (focalLength + z2 + 150);
        const projX = centerX + x1 * scale;
        const projY = centerY + y2 * scale;

        // Size proportional to depth
        const spherePointRadius = Math.max(0.5, (z2 + sphereRadius) / (sphereRadius * 2) * 2.5 + 0.5);

        // Alpha based on depth
        const alpha = Math.max(0.1, (z2 + sphereRadius) / (sphereRadius * 2) * 0.8 + 0.1);

        // Multi-colour particle gradient
        ctx.fillStyle = idx % 2 === 0 ? '#00F0FF' : '#BD00FF';
        ctx.shadowColor = idx % 2 === 0 ? '#00F0FF' : '#BD00FF';
        ctx.shadowBlur = idx % 10 === 0 ? 8 : 0;
        ctx.globalAlpha = alpha;

        ctx.beginPath();
        ctx.arc(projX, projY, spherePointRadius, 0, Math.PI * 2);
        ctx.fill();

        // High technology connectors (faint connections between nearby points)
        if (idx < spherePoints.length - 1 && idx % 12 === 0) {
          ctx.strokeStyle = 'rgba(0, 240, 255, 0.07)';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(projX, projY);
          // Connect to next point projected coordinate
          let nextP = spherePoints[idx + 1];
          let nx = nextP.x * Math.cos(rotY) - nextP.z * Math.sin(rotY);
          let nz = nextP.x * Math.sin(rotY) + nextP.z * Math.cos(rotY);
          let ny = nextP.y * Math.cos(rotX) - nz * Math.sin(rotX);
          let nz2 = nextP.y * Math.sin(rotX) + nz * Math.cos(rotX);
          const nScale = focalLength / (focalLength + nz2 + 150);
          ctx.lineTo(centerX + nx * nScale, centerY + ny * nScale);
          ctx.stroke();
        }

        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1.0;
      });

      // 4. Draw Interlocking Rotating Holographic Rings
      const draw3DRing = (radius: number, color: string, speedMult: number, pulseAmount: number, dash: number[] = []) => {
        const timeVal = dynamicRate * speedMult;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = color;
        ctx.shadowBlur = 4;

        if (dash.length > 0) ctx.setLineDash(dash);

        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2; a += 0.05) {
          // Math distortion to simulate 3D rotation in perspective
          const offsetRadius = radius + Math.sin(a * 4 + timeVal) * pulseAmount;
          // Projected coords representing rotation ellipse
          const rx = Math.cos(a) * offsetRadius;
          const ry = Math.sin(a + timeVal * 0.2) * (offsetRadius * 0.4); 

          // Rotate around Z axis based on mouse
          const rRotX = rx * Math.cos(timeVal * 0.1) - ry * Math.sin(timeVal * 0.1);
          const rRotY = rx * Math.sin(timeVal * 0.1) + ry * Math.cos(timeVal * 0.1);

          if (a === 0) {
            ctx.moveTo(centerX + rRotX, centerY + rRotY);
          } else {
            ctx.lineTo(centerX + rRotX, centerY + rRotY);
          }
        }
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;
      };

      // Draw two offset interlocking rings
      draw3DRing(135, 'rgba(0, 240, 255, 0.45)', 1.2, 5, [10, 15]);
      draw3DRing(155, 'rgba(189, 0, 255, 0.45)', -0.8, 8, [20, 10]);
      draw3DRing(175, 'rgba(255, 0, 122, 0.35)', 1.8, 3);

      // 5. Drawing outer technological HUD telemetry display
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      // Outer border segmented arc
      ctx.arc(centerX, centerY, 215, dynamicRate * 0.5, dynamicRate * 0.5 + Math.PI * 0.6);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 0, 122, 0.35)';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 215, dynamicRate * 0.5 + Math.PI, dynamicRate * 0.5 + Math.PI * 1.5);
      ctx.stroke();

      // UI Hologram Corner targets
      const drawCornerBracket = (cx: number, cy: number, rot: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(0, 0);
        ctx.lineTo(0, 15);
        ctx.stroke();
        ctx.restore();
      };

      drawCornerBracket(20, 20, 0);
      drawCornerBracket(width - 20, 20, Math.PI / 2);
      drawCornerBracket(width - 20, height - 20, Math.PI);
      drawCornerBracket(20, height - 20, -Math.PI / 2);

      animFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[460px] mx-auto flex items-center justify-center p-2 rounded-full cursor-pointer select-none"
    >
      {/* Absolute canvas center-aligned */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block animate-[float_6s_ease-in-out_infinite]"
        style={{ filter: 'drop-shadow(0 0 30px rgba(0, 240, 255, 0.25))' }}
      />

      {/* Real-time fluctuating cyber metric labels pinned on HUD */}
      <div className="absolute top-1/2 left-12 -translate-y-1/2 pointer-events-none flex flex-col gap-1 text-left hidden sm:flex">
        <span className="font-mono text-[8px] text-gray-500 uppercase tracking-widest">BIOMETRIC_LINK</span>
        <span className="font-mono text-xs font-bold text-electric-blue text-glow-blue">98.4% ACT</span>
        <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="bg-electric-blue w-4/5 h-full animate-[pulse_2s_infinite]" />
        </div>
      </div>

      <div className="absolute top-1/2 right-12 -translate-y-1/2 pointer-events-none flex flex-col gap-1 text-right hidden sm:flex">
        <span className="font-mono text-[8px] text-gray-500 uppercase tracking-widest">FORCE_PROJ</span>
        <span className="font-mono text-xs font-bold text-neon-pink text-glow-blue">843 HPW</span>
        <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden self-end">
          <div className="bg-neon-pink w-3/5 h-full animate-[pulse_1.5s_infinite]" />
        </div>
      </div>

      {/* Futuristic Floating Hologram Core Specs Card */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glassmorphism border-cyan-400/20 px-5 py-3.5 rounded-2xl flex items-center gap-3.5 shadow-[0_15px_30px_rgba(0,0,0,0.6)] backdrop-blur-xl hover:border-cyan-400 transition-colors duration-300">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
        <div className="text-left font-mono">
          <span className="text-[8px] text-gray-500 uppercase block tracking-widest">ACTIVE BIOMETRIC NODE</span>
          <span className="text-[11px] font-bold text-white block uppercase">
            {activeSegment === 0 && '🧬 GENE PROFILE SYNCED'}
            {activeSegment === 1 && '⚡ CRYO-CHAMBER STABLE'}
            {activeSegment === 2 && '💪 MYOFASCIAL LOAD 89%'}
            {activeSegment === 3 && '🪐 CELL VOLUMIZER LOCK'}
          </span>
        </div>
      </div>

      {/* Float CSS Animation rules injected */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(0.5deg);
          }
        }
      `}</style>
    </div>
  );
}

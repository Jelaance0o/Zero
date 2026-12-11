import { useEffect, useRef } from "react";

export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = null;
    let previousTime = 0;
    let elapsedTime = 0;
    let particles = [];

    const mouse = { x: -1000, y: -1000 };

    const random = (min, max) => Math.random() * (max - min) + min;

    const gaussian = () =>
      (Math.random() + Math.random() + Math.random() - 1.5) * 2;

    const createParticles = () => {
      particles = [];

      const count = Math.min(Math.floor((width * height) / 1100), 1800);

      for (let i = 0; i < count; i++) {
        let x = Math.random() * width;
        let y = Math.random() * height;

        // Diagonal galaxy formation
        const progress = Math.random();

        const galaxyX = progress * width;
        const galaxyY = height * (0.85 - progress * 0.85);

        const inGalaxy = Math.random() < 0.72;

        if (inGalaxy) {
          x = galaxyX + gaussian() * width * 0.12;
          y = galaxyY + gaussian() * height * 0.11;
        }

        particles.push({
          x,
          y,

          size: random(0.25, 1.15),
          opacity: random(0.12, 0.75),

          phase: random(0, Math.PI * 2),
          twinkle: random(0.3, 1),

          // Extremely slow random movement
          vx: random(-0.025, 0.025),
          vy: random(-0.025, 0.025),

          // Individual random acceleration
          acceleration: random(0.0001, 0.0008),
        });
      }
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;

      if (nextWidth <= 0 || nextHeight <= 0) return;

      const sizeChanged = nextWidth !== width || nextHeight !== height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = nextWidth;
      height = nextHeight;

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (sizeChanged) createParticles();
    };

    const animate = (time) => {
      animationId = null;
      if (document.hidden || width === 0 || height === 0) return;

      const frameDuration = previousTime
        ? Math.min(time - previousTime, 32)
        : 1000 / 60;
      const frameScale = frameDuration / (1000 / 60);
      previousTime = time;
      elapsedTime += frameDuration;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        // Slow random drifting
        p.vx += random(-p.acceleration, p.acceleration) * frameScale;
        p.vy += random(-p.acceleration, p.acceleration) * frameScale;

        // Limit maximum speed
        p.vx = Math.max(-0.035, Math.min(0.035, p.vx));
        p.vy = Math.max(-0.035, Math.min(0.035, p.vy));

        // Gentle damping for natural movement
        p.vx *= Math.pow(0.999, frameScale);
        p.vy *= Math.pow(0.999, frameScale);

        // Move particles
        p.x += p.vx * frameScale;
        p.y += p.vy * frameScale;

        // Wrap around screen
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Gentle mouse interaction
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120 && distance > 0) {
          const force = (120 - distance) / 120;

          p.vx += (dx / distance) * force * 0.0008 * frameScale;
          p.vy += (dy / distance) * force * 0.0008 * frameScale;
        }

        // Slow twinkling
        const opacity =
          p.opacity *
          (0.7 + Math.sin(elapsedTime * 0.0003 * p.twinkle + p.phase) * 0.3);

        // Draw particles
        ctx.fillStyle = `rgba(210, 215, 225, ${opacity})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (
        document.hidden ||
        animationId !== null ||
        width === 0 ||
        height === 0
      ) {
        return;
      }

      previousTime = 0;
      animationId = requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
      previousTime = 0;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = (e) => {
      if (e.relatedTarget) return;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopAnimation();
      } else {
        resize();
        startAnimation();
      }
    };

    const handleResize = () => {
      resize();
      startAnimation();
    };

    resize();

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    startAnimation();

    return () => {
      stopAnimation();

      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

'use client';
import React, { useRef, useEffect } from 'react';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

export default function ParticleBackground({ absolute = false }) {
  const canvasRef = useRef(null);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    // detect touch / mobile devices
    const isMobileDevice = (typeof window !== 'undefined') && (window.matchMedia ? window.matchMedia('(pointer: coarse)').matches : window.innerWidth < 768);
    let lastTick = 0;
    const targetFPS = isMobileDevice ? 30 : 60;
    
    const getParticleCount = (width) => {
      if (isMobileDevice) return absolute ? 8 : 12;
      if (width < 600) return absolute ? 15 : 25;
      if (width < 1024) return absolute ? 35 : 55;
      return absolute ? 55 : 95;
    };

    const resizeCanvas = () => {
      let width = window.innerWidth;
      let height = window.innerHeight;

      if (absolute && canvas.parentElement) {
        width = canvas.parentElement.clientWidth;
        height = canvas.parentElement.clientHeight;
      }
      
      const dpr = isMobileDevice ? Math.min(1.5, window.devicePixelRatio || 1) : (window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      else ctx.scale(dpr, dpr);

      initParticles(width, height);
    };

    const initParticles = (width, height) => {
      const count = getParticleCount(width);
      particles = [];

      for (let i = 0; i < count; i++) {
        const sizeRand = Math.random();
        let size = 2 + Math.random() * 3;
        if (sizeRand > 0.92) {
          size = 8 + Math.random() * 4;
        } else if (sizeRand > 0.75) {
          size = 5 + Math.random() * 3;
        }

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          size,
          alpha: 0.04 + Math.random() * 0.18,
          fadeSpeed: 0.0012 + Math.random() * 0.0028,
          fadingIn: Math.random() > 0.5,
          maxAlpha: 0.08 + Math.random() * 0.18,
          minAlpha: 0.02,
        });
      }
    };

    const drawParticles = (width, height) => {
      ctx.clearRect(0, 0, width, height);
      const baseColor = isDark ? '226, 232, 240' : '15, 23, 42';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (p.fadingIn) {
          p.alpha += p.fadeSpeed;
          if (p.alpha >= p.maxAlpha) p.fadingIn = false;
        } else {
          p.alpha -= p.fadeSpeed;
          if (p.alpha <= p.minAlpha) p.fadingIn = true;
        }

        p.alpha = Math.max(p.minAlpha, Math.min(p.alpha, p.maxAlpha));
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -p.size) p.x = width + p.size;
        else if (p.x > width + p.size) p.x = -p.size;

        if (p.y < -p.size) p.y = height + p.size;
        else if (p.y > height + p.size) p.y = -p.size;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${baseColor}, ${p.alpha})`;
        ctx.fill();
      }
    };

    const tick = () => {
      const now = performance.now();
      const width = absolute && canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      const height = absolute && canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight;
      if (now - lastTick >= (1000 / targetFPS)) {
        drawParticles(width, height);
        lastTick = now;
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    let resizeObserver;
    if (absolute && canvas.parentElement) {
      resizeObserver = new ResizeObserver(() => {
        resizeCanvas();
      });
      resizeObserver.observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }

    resizeCanvas();
    tick();

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', resizeCanvas);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark, absolute]);

  return (
    <Box
      component="canvas"
      ref={canvasRef}
      sx={{
        position: absolute ? 'absolute' : 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: absolute ? 1 : 0,
      }}
    />
  );
}

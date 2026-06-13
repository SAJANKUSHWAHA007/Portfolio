'use client';
import React, { useRef, useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

const skills = [
  { name: 'React.js', color: '#61DAFB' },
  { name: 'Next.js', color: '#FFFFFF' },
  { name: 'JavaScript', color: '#F7DF1E' },
  { name: 'Material UI', color: '#007FFF' },
  { name: 'Tailwind CSS', color: '#38BDF8' },
  { name: 'Three.js', color: '#8B5CF6' },
  { name: 'Framer Motion', color: '#E91E63' },
  { name: 'GSAP', color: '#88CE02' },
  { name: 'Node.js', color: '#339933' },
  { name: 'Redux', color: '#764ABC' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Figma', color: '#F24E1E' },
  { name: 'Vercel', color: '#FFFFFF' },
  { name: 'HTML5', color: '#E34F26' },
  { name: 'CSS3', color: '#1572B6' },
  { name: 'Git', color: '#F05032' },
  { name: 'REST APIs', color: '#10B981' },
  { name: 'React Query', color: '#FF4154' },
  { name: 'Webpack', color: '#1C78C0' },
  { name: 'SQL', color: '#00BCF2' }
];

// Fibonacci sphere distribution for 3D coordinates
function getSpherePoints(count, radius) {
  const points = [];
  const phi = Math.PI * (Math.sqrt(5) - 1);
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    points.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
    });
  }
  return points;
}

export default function SkillsCloud() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  
  const containerRef = useRef(null);
  const rotationRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const hoveredIndexRef = useRef(null);

  const points = useMemo(() => getSpherePoints(skills.length, 135), []);

  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia ? window.matchMedia('(pointer: coarse)') : null;
    setIsTouchDevice(!!(mq && mq.matches));
  }, []);
  useEffect(() => {
    let frameId;
    if (isTouchDevice) return;
    const update = () => {
      const rot = rotationRef.current;
      
      if (hoveredIndexRef.current !== null) {
        // Slow down rotation when hovering over a tag
        rot.targetX += 0.0003;
        rot.targetY += 0.0005;
      } else if (!isDraggingRef.current) {
        // Continuous auto-rotation
        rot.targetX += 0.0012;
        rot.targetY += 0.0018;
      }

      // Smooth damping interpolation
      rot.x += (rot.targetX - rot.x) * 0.1;
      rot.y += (rot.targetY - rot.y) * 0.1;

      if (containerRef.current) {
        const tags = containerRef.current.children;
        const cosX = Math.cos(rot.x);
        const sinX = Math.sin(rot.x);
        const cosY = Math.cos(rot.y);
        const sinY = Math.sin(rot.y);
        const radius = 135;

        for (let i = 0; i < tags.length; i++) {
          const tag = tags[i];
          if (!tag.dataset.x) continue;

          const tx = parseFloat(tag.dataset.x);
          const ty = parseFloat(tag.dataset.y);
          const tz = parseFloat(tag.dataset.z);

          // Apply Y rotation
          const x1 = tx * cosY - tz * sinY;
          const z1 = tx * sinY + tz * cosY;

          // Apply X rotation
          const y2 = ty * cosX - z1 * sinX;
          const z2 = ty * sinX + z1 * cosX;

          // Depth projection variables (scale and opacity)
          const depth = (z2 + radius) / (2 * radius); // 0 (back) to 1 (front)
          const scale = 0.72 + depth * 0.58;
          const opacity = 0.22 + depth * 0.78;

          const isHovered = hoveredIndexRef.current === i;
          const finalScale = isHovered ? scale * 1.35 : scale;
          const finalOpacity = isHovered ? 1.0 : opacity;

          // Project coordinates to 2D translate with centering offset
          tag.style.transform = `translate3d(${x1}px, ${y2}px, 0px) translate(-50%, -50%) scale(${finalScale})`;
          tag.style.opacity = finalOpacity;
          tag.style.zIndex = isHovered ? 999 : Math.round(depth * 100);
        }
      }
      frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [isTouchDevice]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (isTouchDevice) return; // skip dragging handlers on touch devices

    const onMouseDown = (e) => {
      isDraggingRef.current = true;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      container.style.cursor = 'grabbing';
    };

    const onMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - dragStartRef.current.x;
      const deltaY = e.clientY - dragStartRef.current.y;
      
      rotationRef.current.targetY += deltaX * 0.004;
      rotationRef.current.targetX -= deltaY * 0.004;

      dragStartRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
      if (container) container.style.cursor = 'grab';
    };

    const onTouchStart = (e) => {
      if (e.touches.length > 0) {
        isDraggingRef.current = true;
        dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e) => {
      if (!isDraggingRef.current || e.touches.length === 0) return;
      const deltaX = e.touches[0].clientX - dragStartRef.current.x;
      const deltaY = e.touches[0].clientY - dragStartRef.current.y;

      rotationRef.current.targetY += deltaX * 0.004;
      rotationRef.current.targetX -= deltaY * 0.004;

      dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchEnd = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      container.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
    };
  }, [isTouchDevice]);

  if (isTouchDevice) {
    return (
      <Box sx={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', py: 2 }}>
        {skills.map((skill) => (
          <Box
            key={skill.name}
            sx={{
              px: 2,
              py: 1,
              borderRadius: '14px',
              border: `1px solid ${skill.color}33`,
              background: isDark ? 'rgba(6,10,25,0.6)' : 'rgba(255,255,255,0.9)',
              color: skill.color === '#FFFFFF' && !isDark ? '#1A1A2E' : skill.color,
              fontWeight: 700,
              fontSize: '0.85rem',
            }}
          >
            {skill.name}
          </Box>
        ))}
      </Box>
    );
  }

  return (
    <Box
      ref={containerRef}
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        cursor: 'grab',
        userSelect: 'none',
        overflow: 'hidden',
        perspective: '1000px',
      }}
    >
      {skills.map((skill, i) => {
        const pt = points[i];
        const resolvedColor = skill.color === '#FFFFFF' && !isDark ? '#1A1A2E' : skill.color;
        return (
          <Box
            key={skill.name}
            data-x={pt.x}
            data-y={pt.y}
            data-z={pt.z}
            onMouseEnter={() => { hoveredIndexRef.current = i; }}
            onMouseLeave={() => { hoveredIndexRef.current = null; }}
            sx={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              px: { xs: 1.6, sm: 2 },
              py: { xs: 0.6, sm: 0.9 },
              borderRadius: '20px',
              border: `1px solid ${resolvedColor}35`,
              background: isDark ? 'rgba(6, 10, 25, 0.45)' : 'rgba(255, 255, 255, 0.75)',
              backdropFilter: 'blur(6px)',
              color: resolvedColor,
              fontWeight: 700,
              fontSize: { xs: '0.72rem', sm: '0.85rem' },
              fontFamily: 'var(--font-heading), sans-serif',
              whiteSpace: 'nowrap',
              boxShadow: `0 0 15px ${resolvedColor}15`,
              textShadow: `0 0 8px ${resolvedColor}30`,
              transition: 'border-color 0.25s, box-shadow 0.25s, text-shadow 0.25s, background-color 0.25s',
              cursor: 'pointer',
              transformOrigin: 'center center',
              willChange: 'transform, opacity',
              '&:hover': {
                borderColor: resolvedColor,
                boxShadow: `0 0 25px ${resolvedColor}45`,
                textShadow: `0 0 12px ${resolvedColor}85`,
                background: isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.95)',
              }
            }}
          >
            {skill.name}
          </Box>
        );
      })}
    </Box>
  );
}

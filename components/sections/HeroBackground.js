'use client';
import React, { useRef, useEffect, useMemo } from 'react';
import { gsap } from 'gsap';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { FaHtml5 } from 'react-icons/fa';
import {
  SiJavascript,
  SiTailwindcss,
  SiFigma,
} from 'react-icons/si';

const FLOATING_ICONS = [
  { label: 'Ai', color: '#FF9A00', bgDark: 'linear-gradient(145deg, #1a1530 0%, #0d0a1a 100%)', bgLight: 'linear-gradient(145deg, #ede9fe 0%, #ddd6fe 100%)', top: '12%', left: '6%', size: 52, id: 'ai', isLabel: true },
  { label: 'Ps', color: '#31A8FF', bgDark: 'linear-gradient(145deg, #101828 0%, #0a0f1e 100%)', bgLight: 'linear-gradient(145deg, #e0f2fe 0%, #bae6fd 100%)', top: '38%', left: '4%', size: 48, id: 'ps', isLabel: true },
  { Icon: SiTailwindcss, color: '#38BDF8', bgDark: 'linear-gradient(145deg, #0c1829 0%, #071018 100%)', bgLight: 'linear-gradient(145deg, #ecfeff 0%, #cffafe 100%)', top: '68%', left: '10%', size: 46, id: 'tailwind' },
  { Icon: FaHtml5, color: '#E34F26', bgDark: 'linear-gradient(145deg, #1a1020 0%, #0d0818 100%)', bgLight: 'linear-gradient(145deg, #fff1f2 0%, #ffe4e6 100%)', top: '12%', left: '87%', size: 50, id: 'html5' },
  { Icon: SiFigma, color: '#F24E1E', bgDark: 'linear-gradient(145deg, #181028 0%, #0c0818 100%)', bgLight: 'linear-gradient(145deg, #faf5ff 0%, #f3e8ff 100%)', top: '45%', left: '89%', size: 46, id: 'figma' },
  { Icon: SiJavascript, color: '#F7DF1E', bgDark: 'linear-gradient(145deg, #1a1830 0%, #0e0c1a 100%)', bgLight: 'linear-gradient(145deg, #fefce8 0%, #fef9c3 100%)', top: '76%', left: '69%', size: 48, id: 'js' },
];

const RING_CONFIG = [
  { rx: 180, ry: 120, strokeWidth: 1.2, opacity: 0.55, dash: '8 14' },
  { rx: 260, ry: 175, strokeWidth: 1, opacity: 0.45, dash: '6 18' },
  { rx: 340, ry: 230, strokeWidth: 0.9, opacity: 0.38, dash: '10 22' },
  { rx: 420, ry: 285, strokeWidth: 0.8, opacity: 0.3, dash: '5 20' },
  { rx: 500, ry: 340, strokeWidth: 0.7, opacity: 0.22, dash: '12 28' },
  { rx: 580, ry: 395, strokeWidth: 0.6, opacity: 0.16, dash: '4 24' },
];

function useHeroColors() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return useMemo(() => {
    const primary = theme.palette.primary.main;
    const secondary = theme.palette.secondary.main;
    const accent = theme.palette.accent.main;
    const bg = theme.palette.background.default;

    return {
      isDark,
      primary,
      secondary,
      accent,
      bg,
      ringStrokes: isDark
        ? [
            'rgba(99, 102, 241, 0.55)',
            'rgba(129, 110, 246, 0.48)',
            'rgba(139, 92, 246, 0.42)',
            'rgba(109, 92, 231, 0.35)',
            'rgba(6, 182, 212, 0.28)',
            'rgba(99, 102, 241, 0.2)',
          ]
        : [
            'rgba(79, 70, 229, 0.45)',
            'rgba(109, 40, 217, 0.38)',
            'rgba(124, 58, 237, 0.32)',
            'rgba(79, 70, 229, 0.26)',
            'rgba(8, 145, 178, 0.22)',
            'rgba(99, 102, 241, 0.16)',
          ],
      ringGlow: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(79, 70, 229, 0.12)',
      centerGlow: isDark
        ? 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.1) 50%, transparent 70%)'
        : 'radial-gradient(circle, rgba(79,70,229,0.18) 0%, rgba(124,58,237,0.08) 50%, transparent 70%)',
      svgCenterGlow: isDark
        ? { start: 'rgba(99,102,241,0.35)', mid: 'rgba(139,92,246,0.1)', end: 'rgba(6,182,212,0)' }
        : { start: 'rgba(79,70,229,0.25)', mid: 'rgba(124,58,237,0.08)', end: 'rgba(8,145,178,0)' },
      boltFilter: isDark
        ? 'drop-shadow(0 0 24px rgba(99, 102, 241, 0.85)) drop-shadow(0 0 60px rgba(139, 92, 246, 0.45))'
        : 'drop-shadow(0 0 20px rgba(79, 70, 229, 0.6)) drop-shadow(0 0 40px rgba(124, 58, 237, 0.3))',
      boltFilterPulse: isDark
        ? 'drop-shadow(0 0 40px rgba(99, 102, 241, 1)) drop-shadow(0 0 80px rgba(6, 182, 212, 0.6))'
        : 'drop-shadow(0 0 30px rgba(79, 70, 229, 0.8)) drop-shadow(0 0 60px rgba(8, 145, 178, 0.4))',
      boltGrad: [accent, secondary, primary],
      boltCore: isDark ? ['#E0E7FF', '#A5B4FC'] : ['#EEF2FF', '#C7D2FE'],
      particleCube: isDark ? 'rgba(99, 102, 241, 0.65)' : 'rgba(79, 70, 229, 0.5)',
      particleDot: isDark ? 'rgba(6, 182, 212, 0.55)' : 'rgba(8, 145, 178, 0.45)',
      particleShadow: isDark ? '0 0 8px rgba(139, 92, 246, 0.6)' : '0 0 6px rgba(79, 70, 229, 0.4)',
      iconGlow: isDark ? 'rgba(99, 102, 241, 0.42)' : 'rgba(79, 70, 229, 0.32)',
      iconBorder: isDark ? 'rgba(139, 92, 246, 0.35)' : 'rgba(99, 102, 241, 0.28)',
      iconHighlight: isDark ? 'rgba(139, 92, 246, 0.32)' : 'rgba(99, 102, 241, 0.22)',
      vignette: isDark
        ? 'radial-gradient(ellipse at center, transparent 40%, rgba(5,8,22,0.6) 100%)'
        : 'radial-gradient(ellipse at center, transparent 50%, rgba(248,250,252,0.7) 100%)',
      sectionBg: isDark
        ? `
          radial-gradient(ellipse 80% 70% at 58% 45%, rgba(15, 20, 45, 0.95) 0%, transparent 55%),
          radial-gradient(ellipse 60% 50% at 55% 50%, rgba(99, 102, 241, 0.14) 0%, transparent 50%),
          radial-gradient(ellipse 50% 40% at 60% 55%, rgba(139, 92, 246, 0.08) 0%, transparent 45%),
          radial-gradient(circle at 50% 50%, #0a0e1f 0%, ${bg} 45%, ${bg} 100%)
        `
        : `
          radial-gradient(ellipse 80% 70% at 58% 45%, rgba(238, 242, 255, 0.9) 0%, transparent 55%),
          radial-gradient(ellipse 60% 50% at 55% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 50%),
          radial-gradient(ellipse 50% 40% at 60% 55%, rgba(139, 92, 246, 0.05) 0%, transparent 45%),
          radial-gradient(circle at 50% 50%, #f8fafc 0%, ${bg} 100%)
        `,
      textFade: isDark
        ? 'linear-gradient(to right, rgba(5,8,22,0.88) 0%, rgba(5,8,22,0.45) 42%, transparent 68%)'
        : 'linear-gradient(to right, rgba(248,250,252,0.92) 0%, rgba(248,250,252,0.5) 42%, transparent 68%)',
      characterGlow: isDark
        ? 'radial-gradient(ellipse 80% 60% at 75% 100%, rgba(99,102,241,0.2) 0%, transparent 70%)'
        : 'radial-gradient(ellipse 80% 60% at 75% 100%, rgba(99,102,241,0.12) 0%, transparent 70%)',
    };
  }, [theme]);
}

function AdobeLabel({ label, color }) {
  return (
    <span
      style={{
        fontFamily: 'var(--font-heading), sans-serif',
        fontWeight: 800,
        fontSize: '1.1rem',
        color,
        letterSpacing: '-0.02em',
        textShadow: `0 0 14px ${color}, 0 0 6px ${color}aa`,
      }}
    >
      {label}
    </span>
  );
}

function LightningBolt({ innerRef, colors }) {
  const [gradStart, gradMid, gradEnd] = colors.boltGrad;
  const [coreStart, coreEnd] = colors.boltCore;

  return (
    <svg
      ref={innerRef}
      className="hero-lightning hero-parallax-fast"
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        top: '8%',
        right: '6%',
        width: 'clamp(60px, 8vw, 110px)',
        height: 'auto',
        filter: colors.boltFilter,
        opacity: colors.isDark ? 0.95 : 0.85,
      }}
    >
      <defs>
        <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={gradStart} />
          <stop offset="45%" stopColor={gradMid} />
          <stop offset="100%" stopColor={gradEnd} />
        </linearGradient>
        <linearGradient id="boltCore" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={coreStart} stopOpacity="0.95" />
          <stop offset="100%" stopColor={coreEnd} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M72 0 L28 88 L52 88 L38 200 L92 72 L66 72 Z"
        fill="url(#boltGrad)"
        stroke={colors.isDark ? 'rgba(165,180,252,0.5)' : 'rgba(99,102,241,0.4)'}
        strokeWidth="1.5"
      />
      <path
        d="M68 12 L38 82 L54 82 L46 168 L82 78 L62 78 Z"
        fill="url(#boltCore)"
        opacity="0.85"
      />
    </svg>
  );
}

function OrbitalRings({ colors }) {
  const { svgCenterGlow } = colors;

  return (
    <svg
      className="hero-rings hero-parallax-slow"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: 'absolute',
        top: '50%',
        left: '58%',
        transform: 'translate(-50%, -50%)',
        width: 'min(140vw, 1400px)',
        height: 'auto',
        overflow: 'visible',
      }}
    >
      <defs>
        <filter id="ringGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={svgCenterGlow.start} />
          <stop offset="60%" stopColor={svgCenterGlow.mid} />
          <stop offset="100%" stopColor={svgCenterGlow.end} />
        </radialGradient>
      </defs>

      <ellipse cx="600" cy="450" rx="120" ry="80" fill="url(#centerGlow)" />

      {RING_CONFIG.map((ring, i) => (
        <g key={i} className="hero-ring" style={{ transformOrigin: '600px 450px' }}>
          <ellipse
            cx="600"
            cy="450"
            rx={ring.rx}
            ry={ring.ry}
            fill="none"
            stroke={colors.ringGlow}
            strokeWidth={ring.strokeWidth * 3}
            filter="url(#ringGlow)"
          />
          <ellipse
            cx="600"
            cy="450"
            rx={ring.rx}
            ry={ring.ry}
            fill="none"
            stroke={colors.ringStrokes[i]}
            strokeWidth={ring.strokeWidth}
            strokeDasharray={ring.dash}
            strokeLinecap="round"
            filter="url(#ringGlow)"
          />
        </g>
      ))}
    </svg>
  );
}

function FloatingIconBlock({ config, index, iconRefs, colors, hideOnMobile }) {
  const { Icon, label, color, top, left, size, isLabel } = config;
  const bg = colors.isDark ? config.bgDark : config.bgLight;

  return (
    <Box
      ref={(el) => { iconRefs.current[index] = el; }}
      className="hero-icon-block hero-parallax-mid"
      sx={{
        display: hideOnMobile ? { xs: 'none', lg: 'flex' } : 'flex',
        position: 'absolute',
        top,
        left,
        width: size,
        height: size,
        borderRadius: '14px',
        background: bg,
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `
          0 0 28px ${color}88,
          0 0 56px ${color}44,
          0 10px 30px rgba(0, 0, 0, ${colors.isDark ? 0.55 : 0.16}),
          inset 0 1px 1px rgba(255, 255, 255, ${colors.isDark ? 0.25 : 0.75}),
          inset 0 -2px 6px rgba(0, 0, 0, ${colors.isDark ? 0.55 : 0.1})
        `,
        border: `1px solid ${color}55`,
        transformStyle: 'preserve-3d',
        perspective: '600px',
        zIndex: 8,
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: -1,
          borderRadius: '15px',
          background: `linear-gradient(135deg, ${color}33 0%, transparent 50%)`,
          pointerEvents: 'none',
        },
      }}
    >
      {isLabel ? (
        <AdobeLabel label={label} color={color} />
      ) : (
        <Icon size={size * 0.52} color={color} style={{ filter: `drop-shadow(0 0 8px ${color}) drop-shadow(0 0 3px ${color}88)` }} />
      )}
    </Box>
  );
}

function HeroCharacter({ colors, imageWrapRef }) {
  return (
    <Box
      ref={imageWrapRef}
      className="hero-character hero-parallax-mid"
      sx={{
        position: 'absolute',
        bottom: 0,
        right: { xs: '50%', sm: '2%', md: '0%', lg: '2%' },
        transform: { xs: 'translateX(50%)', sm: 'none' },
        width: { xs: 'min(115vw, 480px)', sm: 'min(70vw, 540px)', md: 'min(50vw, 620px)', lg: 'min(44vw, 700px)' },
        maxHeight: { xs: '58vh', sm: '70vh', md: '90vh' },
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 2,
        opacity: 0,
      }}
    >
      <Box
        component="img"
        src="/images/herosectionbackground.png"
        alt=""
        sx={{
          width: '100%',
          height: 'auto',
          maxHeight: 'inherit',
          objectFit: 'contain',
          objectPosition: 'bottom center',
          display: 'block',
          filter: colors.isDark
            ? 'drop-shadow(0 24px 80px rgba(99, 102, 241, 0.4))'
            : 'drop-shadow(0 20px 60px rgba(99, 102, 241, 0.25))',
        }}
      />
    </Box>
  );
}

export default function HeroBackground() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTouch = useMediaQuery('(pointer: coarse)');
  const colors = useHeroColors();
  const containerRef = useRef(null);
  const lightningRef = useRef(null);
  const imageWrapRef = useRef(null);
  const iconRefs = useRef([]);
  const particleRefs = useRef([]);
  const centerGlowRef = useRef(null);

  const particleCount = isMobile ? 12 : 28;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      if (imageWrapRef.current) gsap.set(imageWrapRef.current, { y: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.hero-ring').forEach((ring, i) => {
        gsap.to(ring, {
          rotation: i % 2 === 0 ? 360 : -360,
          duration: 28 + i * 10,
          repeat: -1,
          ease: 'none',
          transformOrigin: '600px 450px',
        });

        gsap.to(ring.querySelector('ellipse:last-child'), {
          strokeOpacity: 0.15,
          duration: 2.5 + i * 0.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      iconRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          y: `+=${18 + (i % 3) * 6}`,
          rotationY: i % 2 === 0 ? 12 : -12,
          rotationX: i % 2 === 0 ? -8 : 8,
          duration: 2.8 + i * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.25,
        });
      });

      if (lightningRef.current) {
        gsap.to(lightningRef.current, {
          opacity: colors.isDark ? 0.55 : 0.65,
          duration: 0.08,
          repeat: -1,
          yoyo: true,
          repeatDelay: gsap.utils.random(1.2, 3.5),
          ease: 'steps(3)',
        });

        gsap.to(lightningRef.current, {
          filter: colors.boltFilterPulse,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (centerGlowRef.current) {
        gsap.to(centerGlowRef.current, {
          scale: 1.15,
          opacity: 0.7,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 50%',
        });
      }

      particleRefs.current.forEach((el, i) => {
        if (!el) return;
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = 80 + (i % 5) * 55;

        gsap.set(el, {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius * 0.65,
        });

        gsap.to(el, {
          rotation: 360,
          duration: 12 + (i % 6) * 4,
          repeat: -1,
          ease: 'none',
        });

        gsap.to(el, {
          x: `+=${gsap.utils.random(-40, 40)}`,
          y: `+=${gsap.utils.random(-25, 25)}`,
          opacity: gsap.utils.random(0.15, 0.75),
          duration: gsap.utils.random(3, 7),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.15,
        });
      });

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { y: '55%', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.35,
            ease: 'power3.out',
            delay: 0.25,
          }
        );

        gsap.to(imageWrapRef.current, {
          y: -10,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.6,
        });
      }

      const handleMouseMove = (e) => {
        if (isTouch) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        gsap.to('.hero-parallax-slow', {
          x: x * 18,
          y: y * 12,
          duration: 1.4,
          ease: 'power2.out',
        });
        gsap.to('.hero-parallax-mid', {
          x: x * 28,
          y: y * 18,
          duration: 1,
          ease: 'power2.out',
        });
        gsap.to('.hero-parallax-fast', {
          x: x * 42,
          y: y * 28,
          duration: 0.7,
          ease: 'power2.out',
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, [colors.isDark, colors.boltFilterPulse, isTouch, particleCount]);

  return (
    <Box
      ref={containerRef}
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        background: colors.sectionBg,
      }}
    >
      <Box
        ref={centerGlowRef}
        className="hero-parallax-slow"
        sx={{
          position: 'absolute',
          top: '50%',
          left: '58%',
          transform: 'translate(-50%, -50%)',
          width: 'min(50vw, 500px)',
          height: 'min(35vw, 350px)',
          borderRadius: '50%',
          background: colors.centerGlow,
          filter: 'blur(20px)',
          zIndex: 0,
        }}
      />

      <OrbitalRings colors={colors} />

      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: { xs: '100%', md: '65%' },
          height: { xs: '50%', md: '70%' },
          background: colors.characterGlow,
          zIndex: 1,
        }}
      />

      <Box
        className="hero-particles hero-parallax-slow"
        sx={{
          position: 'absolute',
          top: '50%',
          left: '58%',
          transform: 'translate(-50%, -50%)',
          width: 0,
          height: 0,
          zIndex: 1,
        }}
      >
        {Array.from({ length: particleCount }).map((_, i) => (
          <Box
            key={i}
            ref={(el) => { particleRefs.current[i] = el; }}
            sx={{
              position: 'absolute',
              width: i % 4 === 0 ? 6 : 3,
              height: i % 4 === 0 ? 6 : 3,
              borderRadius: i % 4 === 0 ? '2px' : '50%',
              background: i % 4 === 0 ? colors.particleCube : colors.particleDot,
              boxShadow: colors.particleShadow,
              opacity: 0.4,
            }}
          />
        ))}
      </Box>

      <HeroCharacter colors={colors} imageWrapRef={imageWrapRef} />

      {FLOATING_ICONS.map((config, i) => (
        <FloatingIconBlock
          key={config.id}
          config={config}
          index={i}
          iconRefs={iconRefs}
          colors={colors}
          hideOnMobile
        />
      ))}

      <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
        <LightningBolt innerRef={lightningRef} colors={colors} />
      </Box>

      <Box sx={{ position: 'absolute', inset: 0, background: colors.textFade, zIndex: 5, pointerEvents: 'none' }} />

      <Box sx={{ position: 'absolute', inset: 0, background: colors.vignette, zIndex: 6, pointerEvents: 'none' }} />

      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: `linear-gradient(to top, ${colors.bg}, transparent)`,
          zIndex: 7,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
}

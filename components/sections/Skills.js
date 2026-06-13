'use client';
import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';
import SectionHeader from '@/components/ui/SectionHeader';
import { revealSectionHeader, revealStagger, revealScale } from '@/components/utils/sectionAnimations';
import ParticleBackground from '@/components/ui/ParticleBackground';

import {
  FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaNodeJs,
} from 'react-icons/fa';
import {
  SiNextdotjs, SiJavascript, SiTailwindcss, SiThreedotjs,
  SiRedux, SiMui, SiTypescript, SiFigma, SiVercel, SiReactquery,
} from 'react-icons/si';

const SkillsCloud = dynamic(() => import('../3d/SkillsCloud'), { ssr: false });

const coreSkills = [
  { name: 'React.js',        level: 90, Icon: FaReact,       color: '#61DAFB' },
  { name: 'Next.js',         level: 85, Icon: SiNextdotjs,   color: '#FFFFFF' },
  { name: 'JavaScript',      level: 90, Icon: SiJavascript,  color: '#F7DF1E' },
  { name: 'Material UI',     level: 90, Icon: SiMui,         color: '#007FFF' },
  { name: 'Tailwind CSS',    level: 95, Icon: SiTailwindcss, color: '#38BDF8' },
  { name: 'Three.js / R3F',  level: 75, Icon: SiThreedotjs,  color: '#8B5CF6' },
  { name: 'Redux Toolkit',   level: 85, Icon: SiRedux,       color: '#764ABC' },
  { name: 'HTML5 & CSS3',    level: 95, Icon: FaHtml5,       color: '#E34F26' },
];

const marqueeLogos = [
  { Icon: FaReact,       color: '#61DAFB', label: 'React' },
  { Icon: SiNextdotjs,   color: '#FFFFFF', label: 'Next.js' },
  { Icon: SiJavascript,  color: '#F7DF1E', label: 'JavaScript' },
  { Icon: SiTypescript,  color: '#3178C6', label: 'TypeScript' },
  { Icon: SiTailwindcss, color: '#38BDF8', label: 'Tailwind' },
  { Icon: SiMui,         color: '#007FFF', label: 'MUI' },
  { Icon: SiRedux,       color: '#764ABC', label: 'Redux' },
  { Icon: SiThreedotjs,  color: '#8B5CF6', label: 'Three.js' },
  { Icon: FaNodeJs,      color: '#339933', label: 'Node.js' },
  { Icon: FaGitAlt,      color: '#F05032', label: 'Git' },
  { Icon: SiFigma,       color: '#F24E1E', label: 'Figma' },
  { Icon: SiVercel,      color: '#FFFFFF', label: 'Vercel' },
  { Icon: FaCss3Alt,     color: '#1572B6', label: 'CSS3' },
  { Icon: SiReactquery,  color: '#FF4154', label: 'React Query' },
];

function Counter({ value }) {
  const [count, setCount] = React.useState(0);
  const ref = useRef(null);
  const isInView = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isInView.current) {
        isInView.current = true;
        let start = 0;
        const duration = 1200; // 1.2s
        const startTime = performance.now();

        const updateCount = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out quad
          const ease = progress * (2 - progress);
          setCount(Math.floor(ease * value));

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          }
        };
        requestAnimationFrame(updateCount);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{count}</span>;
}

function CircularProgressIcon({ Icon, color, level, isHovered }) {
  const theme = useTheme();
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (level / 100) * circumference;
  const resolvedColor = color === '#FFFFFF' && theme.palette.mode === 'light' ? '#1A1A2E' : color;

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex', mb: 1.5 }}>
      <svg width="72" height="72" style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx="36" cy="36" r={radius} fill="transparent"
          stroke={theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}
          strokeWidth="4"
        />
        <motion.circle
          cx="36" cy="36" r={radius} fill="transparent"
          stroke={resolvedColor}
          strokeWidth={isHovered ? 5.5 : 4}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: dashOffset }}
          viewport={{ once: true }}
          animate={{
            strokeDashoffset: dashOffset,
            filter: isHovered ? `drop-shadow(0 0 10px ${resolvedColor})` : `drop-shadow(0 0 0px transparent)`
          }}
          transition={{
            strokeDashoffset: { duration: 1.6, ease: 'easeOut', delay: 0.1 },
            strokeWidth: { duration: 0.25 },
            filter: { duration: 0.25 }
          }}
        />
      </svg>
      <Box
        component={motion.div}
        animate={{
          scale: isHovered ? 1.25 : 1,
          rotate: isHovered ? 360 : 0
        }}
        transition={{
          rotate: { duration: 0.8, ease: 'easeInOut' },
          scale: { duration: 0.25 }
        }}
        sx={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: resolvedColor,
          filter: `drop-shadow(0 0 8px ${resolvedColor}77)`,
        }}
      >
        <Icon size={28} />
      </Box>
    </Box>
  );
}

function SkillCard({ name, level, Icon, color }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const resolvedColor = color === '#FFFFFF' && !isDark ? '#1A1A2E' : color;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Grid size={{ xs: 6, sm: 6, md: 6 }}>
      <Box
        className="skill-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        sx={{
          p: { xs: 2, sm: 3 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          borderRadius: 3,
          cursor: 'default',
          border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
          backdropFilter: 'blur(12px)',
          background: isDark
            ? isHovered
              ? `radial-gradient(circle at 50% 100%, ${resolvedColor}15 0%, rgba(255,255,255,0.03) 100%)`
              : 'rgba(255,255,255,0.03)'
            : isHovered
              ? `radial-gradient(circle at 50% 100%, ${resolvedColor}10 0%, rgba(255,255,255,0.7) 100%)`
              : 'rgba(255,255,255,0.7)',
          transition: 'border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease, background 0.35s ease',
          overflow: 'hidden',
          '&:hover': {
            borderColor: `${resolvedColor}77`,
            boxShadow: `0 16px 40px ${resolvedColor}25`,
            transform: 'translateY(-8px)',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: '3px',
            background: resolvedColor,
            opacity: 0,
            transition: 'opacity 0.35s ease',
          },
          '&:hover::before': { opacity: 1 },
        }}
      >
        <CircularProgressIcon Icon={Icon} color={color} level={level} isHovered={isHovered} />
        <Typography variant="subtitle2" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'text.primary', mb: 0.4, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
          {name}
        </Typography>
        <Typography variant="caption" sx={{ fontWeight: 700, color: resolvedColor, letterSpacing: 1 }}>
          <Counter value={level} />%
        </Typography>
      </Box>
    </Grid>
  );
}

function MarqueeLogo({ Icon, color, label }) {
  const theme = useTheme();
  const resolvedColor = color === '#FFFFFF' && theme.palette.mode === 'light' ? '#1A1A2E' : color;

  return (
    <Box sx={{
      display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 0.8,
      mx: { xs: 2, sm: 4 }, flexShrink: 0, color: resolvedColor, opacity: 0.65,
      transition: 'opacity 0.3s, transform 0.3s',
      '&:hover': { opacity: 1, transform: 'translateY(-4px)' },
    }}>
      <Icon size={32} style={{ filter: `drop-shadow(0 0 8px ${resolvedColor}60)` }} />
      <Typography variant="caption" sx={{ fontWeight: 600, whiteSpace: 'nowrap', color: 'text.secondary', fontSize: '0.65rem' }}>
        {label}
      </Typography>
    </Box>
  );
}

function Marquee({ logos, isDark }) {
  const doubled = [...logos, ...logos];
  const bgColor = isDark ? '#050816' : '#F8FAFC';

  return (
    <Box sx={{ overflow: 'hidden', position: 'relative', mt: { xs: 6, md: 10 } }}>
      <Box sx={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: { xs: 40, sm: 80 }, zIndex: 2,
        background: `linear-gradient(to right, ${bgColor}, transparent)`,
        pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: { xs: 40, sm: 80 }, zIndex: 2,
        background: `linear-gradient(to left, ${bgColor}, transparent)`,
        pointerEvents: 'none',
      }} />
      <Box
        component={motion.div}
        animate={{ x: [0, '-50%'] }}
        transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
        sx={{ display: 'inline-flex', py: 2 }}
      >
        {doubled.map((logo, i) => (
          <MarqueeLogo key={i} {...logo} />
        ))}
      </Box>
    </Box>
  );
}

export default function Skills() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef(null);
  const cloudRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    revealSectionHeader(headerRef.current, sectionRef.current);
    if (cardsRef.current) {
      revealStagger(cardsRef.current.querySelectorAll('.skill-card'), sectionRef.current, {
        y: 35,
        scale: 0.92,
        stagger: 0.07,
      });
    }
    revealScale(cloudRef.current, sectionRef.current);
  }, []);

  return (
    <Box
      id="skills"
      ref={sectionRef}
      component="section"
      sx={{
        py: { xs: 10, md: 16 },
        position: 'relative',
        background: isDark
          ? 'radial-gradient(circle at 90% 10%, rgba(10,10,35,1) 0%, rgba(5,8,22,1) 90%)'
          : 'radial-gradient(circle at 90% 10%, rgba(226,232,240,1) 0%, rgba(248,250,252,1) 90%)',
        overflow: 'hidden',
      }}
    >
      {/* Floating particles inside the skills background */}
      <ParticleBackground absolute />

      <Box sx={{
        position: 'absolute', bottom: '10%', left: '-5%',
        width: { xs: 250, md: 400 }, height: { xs: 250, md: 400 }, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
        pointerEvents: 'none', filter: 'blur(20px)',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, px: { xs: 2, sm: 3 } }}>
        <SectionHeader
          headerRef={headerRef}
          badge="Skills"
          title="My"
          highlight="Skills"
          subtitle="Technologies I use to build fast, beautiful, and scalable web applications."
        />

        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                mb: 1.5,
                color: 'text.primary',
                fontSize: { xs: '1.35rem', md: '1.75rem' },
              }}
            >
              Technical Stack
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7, fontSize: { xs: '0.95rem', md: '1rem' } }}>
              Hover any card to watch its mastery ring glow. Each metric reflects real-world project experience.
            </Typography>

            <Grid container spacing={2} ref={cardsRef}>
              {coreSkills.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </Grid>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box ref={cloudRef} sx={{ width: '100%', maxWidth: 500 }}>
              <Typography
                variant="subtitle2"
                sx={{ color: 'text.secondary', fontStyle: 'italic', textAlign: 'center', mb: 1.5, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}
              >
                Interactive 3D Skill Cloud — drag to rotate
              </Typography>
              <Box
                sx={{
                  p: '1px',
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.4) 0%, rgba(139,92,246,0.2) 50%, rgba(6,182,212,0.35) 100%)',
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: { xs: 280, sm: 340, md: 420 },
                    borderRadius: '15px',
                    background: isDark ? 'rgba(10,15,30,0.6)' : 'rgba(255,255,255,0.85)',
                    backdropFilter: 'blur(12px)',
                    overflow: 'hidden',
                  }}
                >
                  <SkillsCloud />
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Marquee logos={marqueeLogos} isDark={isDark} />
      </Container>
    </Box>
  );
}

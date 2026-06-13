'use client';
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import DownloadIcon from '@mui/icons-material/Download';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import SectionHeader from '@/components/ui/SectionHeader';
import { revealSectionHeader, revealStagger, revealSlide } from '@/components/utils/sectionAnimations';
import ParticleBackground from '@/components/ui/ParticleBackground';

function StatCounter({ target, suffix = '', duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView) return undefined;
    const end = parseInt(target, 10);
    if (end === 0) return undefined;

    let start = 0;
    const stepDuration = (duration * 1000) / end;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function PremiumCard({ children, accentColor, isDark, delay = 0 }) {
  return (
    <Box
      className="about-card"
      sx={{
        p: '1px',
        borderRadius: 4,
        background: `linear-gradient(135deg, ${accentColor}55 0%, rgba(99,102,241,0.15) 50%, rgba(6,182,212,0.25) 100%)`,
        transition: 'transform 0.35s ease, box-shadow 0.35s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: `0 16px 48px ${accentColor}22`,
        },
      }}
    >
      <Box
        sx={{
          borderRadius: '15px',
          background: isDark ? 'rgba(10, 15, 30, 0.85)' : 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>{children}</CardContent>
      </Box>
    </Box>
  );
}

export default function About() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const contentRef = useRef(null);
  const cardsRef = useRef(null);

  const stats = [
    { label: 'Years Experience', target: '1', suffix: '+' },
    { label: 'Projects Completed', target: '20', suffix: '+' },
    { label: 'Technologies Mastered', target: '10', suffix: '+' },
  ];

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    revealSectionHeader(headerRef.current, sectionRef.current);
    revealSlide(contentRef.current, sectionRef.current, 'left');
    if (cardsRef.current) {
      revealStagger(cardsRef.current.querySelectorAll('.about-card'), sectionRef.current, {
        y: 50,
        stagger: 0.15,
        start: 'top 75%',
      });
    }
  }, []);

  return (
    <Box
      id="about"
      ref={sectionRef}
      component="section"
      sx={{
        py: { xs: 10, md: 16 },
        position: 'relative',
        background: isDark ? '#050816' : '#F8FAFC',
        overflow: 'hidden',
      }}
    >
      {/* Floating particles inside the about background */}
      <ParticleBackground absolute />

      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: { xs: 300, md: 500 },
          height: { xs: 300, md: 500 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(20px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          left: '-8%',
          width: { xs: 250, md: 400 },
          height: { xs: 250, md: 400 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(30px)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, px: { xs: 2, sm: 3 } }}>
        <SectionHeader
          headerRef={headerRef}
          badge="About"
          title="About"
          highlight="Me"
          subtitle="Frontend developer passionate about crafting immersive, high-performance digital experiences."
        />

        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Box ref={contentRef}>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  mb: 3,
                  color: 'text.primary',
                  fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
                }}
              >
                Frontend Developer &{' '}
                <Box component="span" className="text-gradient-primary">
                  Creative Technologist
                </Box>
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: 'text.secondary', mb: 3, fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8 }}
              >
                I am Sajan Kushwaha, a dedicated Frontend Developer based in Vapi, Gujarat. I specialize in building highly responsive, intuitive, and visually stunning user interfaces using modern web technologies like Next.js, React, and Material-UI.
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: 'text.secondary', mb: 4, fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8 }}
              >
                Currently at Techreale, I engineer multilingual web applications, design reusable component architectures, and collaborate on building next-level user experiences that merge technical excellence with visual artistry.
              </Typography>

              <Grid container spacing={2} sx={{ mb: 4 }}>
                {stats.map((stat) => (
                  <Grid size={{ xs: 12, sm: 4 }} key={stat.label}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: 3,
                        textAlign: { xs: 'center', sm: 'left' },
                        background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.8)',
                        border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
                        backdropFilter: 'blur(8px)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderColor: 'rgba(99,102,241,0.3)',
                          transform: 'translateY(-4px)',
                          boxShadow: '0 8px 24px rgba(99,102,241,0.12)',
                        },
                      }}
                    >
                      <Typography
                        variant="h3"
                        sx={{
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 800,
                          color: 'primary.main',
                          mb: 0.5,
                          fontSize: { xs: '2rem', md: '2.5rem' },
                        }}
                      >
                        <StatCounter target={stat.target} suffix={stat.suffix} />
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                component="a"
                href="/Sajan_Kushwaha_Resume.pdf"
                download="Sajan_Kushwaha_Resume.pdf"
                fullWidth={false}
                sx={{
                  width: { xs: '100%', sm: 'auto' },
                  py: 1.5,
                  px: 3,
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                  boxShadow: '0 8px 32px rgba(99, 102, 241, 0.3)',
                  transition: 'all 0.35s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 12px 40px rgba(99, 102, 241, 0.45)',
                  },
                }}
              >
                Download Resume
              </Button>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={3} ref={cardsRef}>
              <PremiumCard accentColor="#06B6D4" isDark={isDark}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: 'rgba(6, 182, 212, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'accent.main',
                      flexShrink: 0,
                    }}
                  >
                    <FaBriefcase size={20} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'accent.main', mb: 0.5 }}>
                      Current Work
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      Front-End Developer @ Techreale
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1, lineHeight: 1.7 }}>
                      Building responsive, multilingual Next.js applications with Redux/React Query and polished micro-interactions.
                    </Typography>
                  </Box>
                </Stack>
              </PremiumCard>

              <PremiumCard accentColor="#8B5CF6" isDark={isDark}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: 'rgba(139, 92, 246, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'secondary.main',
                      flexShrink: 0,
                    }}
                  >
                    <FaGraduationCap size={20} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'secondary.main', mb: 0.5 }}>
                      Education
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                      BE – Computer Science & Engineering
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Laxmi Institute of Technology | CGPA: 8.91
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      Sep 2021 – June 2025
                    </Typography>
                  </Box>
                </Stack>
              </PremiumCard>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

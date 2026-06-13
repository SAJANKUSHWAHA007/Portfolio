'use client';
import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import SectionHeader from '@/components/ui/SectionHeader';
import { revealSectionHeader, revealStagger } from '@/components/utils/sectionAnimations';

function TiltCard({ children, theme, enableTilt }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-150, 150], [8, -8]);
  const rotateY = useTransform(x, [-150, 150], [-8, 8]);

  const handleMouseMove = (event) => {
    if (!enableTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const mouseX = event.clientX - rect.left - rect.width / 2;
    const mouseY = event.clientY - rect.top - rect.height / 2;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Box
      component={motion.div}
      style={enableTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 } : {}}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{ height: '100%' }}
    >
      {children}
    </Box>
  );
}

const projects = [
  {
    title: 'Veeransh Pharma-Chemical',
    subtitle: 'Corporate Multilingual Web Platform',
    image: '/images/veeransh.png',
    description: [
      'Built a modern multilingual corporate website using Next.js 15 & React 19 supporting 11+ global languages.',
      'Engineered a fully responsive UI using Material-UI, delivering a clean interface with custom animations.',
      'Implemented product catalog, blogs, contact forms, and export inquiry workflows.',
      'Integrated React Hook Form with robust validation and schema-based checks.',
      'Added sitemap generation, metadata API optimization, and optimized page load times.',
    ],
    tags: ['Next.js 15', 'React 19', 'Material-UI', 'React Hook Form', 'i18n', 'SEO'],
    demoLink: 'https://veeranshpharma.com',
    githubLink: 'https://github.com/SajanKushwaha/veeransh-pharma',
  },
  {
    title: 'Tamkeen Web',
    subtitle: 'Job & Upskilling Career Portal',
    image: '/images/tamkeen.png',
    description: [
      'Developed a full-featured job search and upskilling platform using Next.js 15.',
      'Implemented Redux Toolkit for state management and integrated REST APIs for profiles, jobs, and courses.',
      'Built responsive UI using Tailwind CSS & Material-UI, ensuring seamless cross-device experience.',
      'Designed multilingual localized support with i18n workflows.',
    ],
    tags: ['Next.js 15', 'Redux Toolkit', 'Tailwind CSS', 'Material-UI', 'REST APIs', 'i18n'],
    demoLink: 'https://tamkeen-web.com',
    githubLink: 'https://github.com/SajanKushwaha/tamkeen-web',
  },
];

export default function Projects() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    revealSectionHeader(headerRef.current, sectionRef.current);
    if (gridRef.current) {
      revealStagger(gridRef.current.querySelectorAll('.project-card'), sectionRef.current, {
        y: 60,
        stagger: 0.2,
      });
    }
  }, []);

  return (
    <Box
      id="projects"
      ref={sectionRef}
      component="section"
      sx={{
        py: { xs: 10, md: 16 },
        position: 'relative',
        background: isDark ? '#050816' : '#F8FAFC',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: { xs: 350, md: 600 },
          height: { xs: 350, md: 600 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(30px)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3 } }}>
        <SectionHeader
          headerRef={headerRef}
          badge="Portfolio"
          title="Featured"
          highlight="Projects"
          subtitle="Real-world applications built with modern frameworks, clean architecture, and pixel-perfect UI."
        />

        <Grid container spacing={{ xs: 3, md: 4 }} ref={gridRef}>
          {projects.map((project, index) => (
            <Grid size={{ xs: 12, md: 6 }} key={index}>
              <Box
                className="project-card"
                sx={{
                  p: '1px',
                  borderRadius: 4,
                  height: '100%',
                  background: 'linear-gradient(145deg, rgba(99,102,241,0.35) 0%, rgba(139,92,246,0.15) 50%, rgba(6,182,212,0.25) 100%)',
                  transition: 'box-shadow 0.4s ease',
                  '&:hover': {
                    boxShadow: '0 20px 60px rgba(99, 102, 241, 0.18)',
                  },
                }}
              >
                <TiltCard theme={theme} enableTilt={isDesktop}>
                  <Box
                    sx={{
                      borderRadius: '15px',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                      background: isDark ? 'rgba(10, 15, 30, 0.9)' : 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(16px)',
                    }}
                  >
                    <Box sx={{ position: 'relative', overflow: 'hidden', height: { xs: 200, sm: 240, md: 260 } }}>
                      <CardMedia
                        component="img"
                        image={project.image}
                        alt={project.title}
                        sx={{
                          height: '100%',
                          width: '100%',
                          objectFit: 'cover',
                          objectPosition: 'top center',
                          transition: 'transform 0.6s ease',
                          '.project-card:hover &': { transform: 'scale(1.06)' },
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to bottom, rgba(5,8,22,0.05) 40%, rgba(5,8,22,0.85) 100%)',
                        }}
                      />
                      <Chip
                        label={`0${index + 1}`}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 16,
                          left: 16,
                          fontWeight: 700,
                          background: 'rgba(99,102,241,0.85)',
                          color: '#fff',
                          backdropFilter: 'blur(8px)',
                        }}
                      />
                    </Box>

                    <CardContent sx={{ p: { xs: 2.5, sm: 3 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 700,
                          color: 'text.primary',
                          fontSize: { xs: '1.15rem', sm: '1.35rem' },
                        }}
                      >
                        {project.title}
                      </Typography>
                      <Typography variant="subtitle2" sx={{ color: 'accent.main', mb: 2, fontWeight: 600, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                        {project.subtitle}
                      </Typography>

                      <Box sx={{ mb: 3, flexGrow: 1 }}>
                        {project.description.slice(0, isDesktop ? project.description.length : 3).map((bullet, i) => (
                          <Typography
                            key={i}
                            variant="body2"
                            sx={{
                              color: 'text.secondary',
                              mb: 1,
                              pl: 2,
                              fontSize: { xs: '0.8rem', sm: '0.875rem' },
                              lineHeight: 1.6,
                              position: 'relative',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                left: 0,
                                top: 8,
                                width: 5,
                                height: 5,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                              },
                            }}
                          >
                            {bullet}
                          </Typography>
                        ))}
                      </Box>

                      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1, mb: 3 }}>
                        {project.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            sx={{
                              background: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)',
                              color: 'primary.main',
                              border: '1px solid rgba(99,102,241,0.2)',
                              fontWeight: 600,
                              fontSize: { xs: '0.65rem', sm: '0.75rem' },
                            }}
                          />
                        ))}
                      </Stack>

                      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<FaExternalLinkAlt />}
                          href={project.demoLink}
                          target="_blank"
                          sx={{
                            flex: 1,
                            py: 1.2,
                            borderRadius: '12px',
                            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                            boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: '0 8px 28px rgba(99, 102, 241, 0.45)',
                            },
                          }}
                        >
                          Live Demo
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<FaGithub />}
                          href={project.githubLink}
                          target="_blank"
                          sx={{
                            flex: 1,
                            py: 1.2,
                            borderRadius: '12px',
                            borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
                            color: 'text.primary',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              borderColor: 'primary.main',
                              background: 'rgba(99, 102, 241, 0.08)',
                              transform: 'translateY(-2px)',
                            },
                          }}
                        >
                          GitHub
                        </Button>
                      </Stack>
                    </CardContent>
                  </Box>
                </TiltCard>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

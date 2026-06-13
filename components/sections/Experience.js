'use client';
import React, { useEffect, useRef } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useTheme } from '@mui/material/styles';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleBackground from '@/components/ui/ParticleBackground';

gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
  {
    role: 'Front-End Developer',
    company: 'Techreale',
    duration: 'Jan 2025 – Present',
    description: [
      'Engineered responsive, multilingual web applications using Next.js 15 and React 19.',
      'Developed reusable component architectures, integrating REST APIs with Redux Toolkit and React Query.',
      'Implemented localized content delivery workflow (i18n) for international audiences.',
      'Polished user experiences with modern design systems and smooth fluid animations.',
    ],
    type: 'work',
  },
  {
    role: 'BE – Computer Science & Engineering',
    company: 'Laxmi Institute of Technology',
    duration: 'Sep 2021 – June 2025',
    description: [
      'Graduated with an outstanding CGPA of 8.91/10.',
      'Gained deep knowledge in Data Structures, Algorithms, DBMS, and Software Engineering.',
      'Participated in LIT Hackathons and spearheaded PHP web application workshops.',
    ],
    type: 'education',
  },
  {
    role: 'JavaScript Intern',
    company: 'Allied Infosoft',
    duration: 'July 2024 (15 Days)',
    description: [
      'Introduced to modern front-end technologies and workflows.',
      'Implemented basic hands-on JavaScript and CSS interactive web projects.',
      'Collaborated in a team environment to understand software development life cycles.',
    ],
    type: 'internship',
  },
];

export default function Experience() {
  const theme = useTheme();
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    // ScrollTrigger progress line fill animation
    const progressAnimation = gsap.fromTo(
      progressLineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top 70%',
          end: 'bottom 70%',
          scrub: true,
        },
      }
    );

    // Card slide-in animations
    const cards = timelineRef.current.querySelectorAll('.timeline-card-wrapper');
    const dots = timelineRef.current.querySelectorAll('.timeline-dot');

    cards.forEach((card, index) => {
      const isLeft = index % 2 === 0;
      gsap.fromTo(
        card,
        {
          opacity: 0,
          x: isLeft ? -50 : 50,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    dots.forEach((dot) => {
      gsap.fromTo(
        dot,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: dot,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      progressAnimation.scrollTrigger?.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <Box
      id="experience"
      component="section"
      ref={triggerRef}
      sx={{
        py: { xs: 12, md: 16 },
        position: 'relative',
        background: theme.palette.mode === 'dark' 
          ? 'radial-gradient(circle at 10% 90%, rgba(10, 10, 35, 1) 0%, rgba(5, 8, 22, 1) 90%)'
          : 'radial-gradient(circle at 10% 90%, rgba(226, 232, 240, 1) 0%, rgba(248, 250, 252, 1) 90%)',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        {/* Section title */}
        <Box sx={{ mb: 10, textAlign: 'center' }}>
          <Typography
            variant="h3"
            sx={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              mb: 2,
              color: 'text.primary',
            }}
          >
            My{' '}
            <Box component="span" className="text-gradient-primary">
              Journey
            </Box>
          </Typography>
          <Box
            sx={{
              width: '80px',
              height: '4px',
              background: 'linear-gradient(90deg, #6366F1, #8B5CF6)',
              margin: '0 auto',
              borderRadius: '2px',
            }}
          />
        </Box>

        {/* Timeline wrapper */}
        <Box ref={timelineRef} sx={{ position: 'relative', minHeight: '600px', py: 4 }}>
          {/* Central Line (Desktop) / Left Line (Mobile) */}
          <Box
            sx={{
              position: 'absolute',
              left: { xs: '20px', md: '50%' },
              transform: 'translateX(-50%)',
              top: 0,
              bottom: 0,
              width: '4px',
              backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
              borderRadius: '2px',
              zIndex: 1,
            }}
          >
            {/* Glowing fill line animated by GSAP */}
            <Box
              ref={progressLineRef}
              sx={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to bottom, #6366F1, #8B5CF6, #06B6D4)',
                transformOrigin: 'top center',
                boxShadow: '0 0 12px #6366F1',
              }}
            />
          </Box>

          {/* Timeline Events */}
          {timelineEvents.map((event, index) => {
            const isLeft = index % 2 === 0;
            return (
              <Box
                key={index}
                sx={{
                  position: 'relative',
                  mb: { xs: 6, md: 8 },
                  zIndex: 2,
                }}
              >
                {/* Milestone Dot */}
                <Box
                  className="timeline-dot"
                  sx={{
                    position: 'absolute',
                    left: { xs: '20px', md: '50%' },
                    transform: 'translate(-50%, 20px)',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: event.type === 'work' 
                      ? 'linear-gradient(135deg, #6366F1, #8B5CF6)' 
                      : 'linear-gradient(135deg, #06B6D4, #3B82F6)',
                    boxShadow: event.type === 'work' 
                      ? '0 0 10px rgba(99, 102, 241, 0.8)' 
                      : '0 0 10px rgba(6, 182, 212, 0.8)',
                    border: `4px solid ${theme.palette.background.default}`,
                  }}
                />

                {/* Grid layout */}
                <Grid container sx={{ justifyContent: isLeft ? 'flex-start' : 'flex-end' }}>
                  <Grid
                  
                    size={{xs:11 , md:5.4}}
                    className="timeline-card-wrapper"
                    sx={{
                      ml: { xs: '45px', md: 0 },
                    }}
                  >
                    <Card
                      className={theme.palette.mode === 'dark' ? 'glass-panel' : 'glass-panel-light'}
                      sx={{
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-5px)',
                          borderColor: event.type === 'work' ? 'primary.main' : 'accent.main',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 4 }}>
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: { xs: 'flex-start', sm: 'center' },
                            flexDirection: { xs: 'column', sm: 'row' },
                            mb: 2,
                          }}
                        >
                          <Typography
                            variant="h5"
                            sx={{
                              fontFamily: 'var(--font-heading)',
                              fontWeight: 700,
                              color: 'text.primary',
                            }}
                          >
                            {event.role}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              fontWeight: 600,
                              color: event.type === 'work' ? 'primary.main' : 'accent.main',
                              backgroundColor: event.type === 'work' 
                                ? 'rgba(99, 102, 241, 0.1)' 
                                : 'rgba(6, 182, 212, 0.1)',
                              px: 1.5,
                              py: 0.5,
                              borderRadius: 4,
                              mt: { xs: 1, sm: 0 },
                            }}
                          >
                            {event.duration}
                          </Typography>
                        </Box>

                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 600, color: 'text.secondary', mb: 2 }}
                        >
                          {event.company}
                        </Typography>

                        {/* Event descriptions */}
                        <Box>
                          {event.description.map((desc, dIndex) => (
                            <Typography
                              key={dIndex}
                              variant="body2"
                              sx={{
                                color: 'text.secondary',
                                mb: 1,
                                position: 'relative',
                                pl: 2,
                                '&::before': {
                                  content: '""',
                                  position: 'absolute',
                                  left: 0,
                                  top: 8,
                                  width: 5,
                                  height: 5,
                                  borderRadius: '50%',
                                  backgroundColor: event.type === 'work' ? 'primary.main' : 'accent.main',
                                },
                              }}
                            >
                              {desc}
                            </Typography>
                          ))}
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}

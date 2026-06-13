'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Rating from '@mui/material/Rating';
import { useTheme } from '@mui/material/styles';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import SectionHeader from '@/components/ui/SectionHeader';
import { revealSectionHeader, revealScale } from '@/components/utils/sectionAnimations';

const testimonials = [
  {
    name: 'Rajesh Patel',
    role: 'Managing Director, Veeransh Pharma',
    content: 'Sajan is a stellar front-end developer. He completely redesigned our corporate pharma platform with Next.js and Material UI, integrating complex workflows and 11+ languages seamlessly. Highly recommend his design & development skills!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rating: 5,
  },
  {
    name: 'Sarah Al-Mansoori',
    role: 'Lead Architect, Tamkeen Portal',
    content: 'Collaborating with Sajan was an absolute pleasure. He developed our job & career portal with Redux Toolkit and Tailwind, delivering a high-performance multilingual user experience. His attention to code quality and responsiveness was top-notch.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    rating: 5,
  },
  {
    name: 'Amit Shah',
    role: 'Senior Developer, Techreale',
    content: 'Sajan is proactive, creative, and highly adaptable. His grasp of state management using React Query, reusable component structures, and visual motion using libraries like Framer Motion makes him a massive asset to any engineering team.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    rating: 5,
  },
];

export default function Testimonials() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const autoPlayRef = useRef(null);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const carouselRef = useRef(null);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      rotateY: dir > 0 ? 12 : -12,
      scale: 0.94,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.35 },
        rotateY: { duration: 0.45 },
        scale: { duration: 0.45 },
      },
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      rotateY: dir > 0 ? -12 : 12,
      scale: 0.94,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const resetTimer = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(handleNext, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return undefined;
    revealSectionHeader(headerRef.current, sectionRef.current);
    revealScale(carouselRef.current, sectionRef.current);
  }, []);

  const handleDotClick = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    resetTimer();
  };

  const current = testimonials[currentIndex];

  return (
    <Box
      id="testimonials"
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
          top: '10%',
          right: '5%',
          width: { xs: 250, md: 400 },
          height: { xs: 250, md: 400 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(30px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '5%',
          left: '10%',
          width: { xs: 200, md: 350 },
          height: { xs: 200, md: 350 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(25px)',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3 } }}>
        <SectionHeader
          headerRef={headerRef}
          badge="Testimonials"
          title="What Clients"
          highlight="Say"
          subtitle="Feedback from clients and collaborators I've had the pleasure to work with."
        />

        <Box
          ref={carouselRef}
          sx={{
            position: 'relative',
            minHeight: { xs: 'auto', sm: 340 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: 1000,
            py: { xs: 1, sm: 0 },
          }}
          onMouseEnter={() => clearInterval(autoPlayRef.current)}
          onMouseLeave={resetTimer}
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <Box
              component={motion.div}
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              sx={{
                width: '100%',
                maxWidth: 720,
              }}
            >
              <Box
                sx={{
                  p: '1px',
                  borderRadius: 4,
                  background: 'linear-gradient(145deg, rgba(99,102,241,0.4) 0%, rgba(139,92,246,0.2) 50%, rgba(6,182,212,0.3) 100%)',
                  boxShadow: isDark
                    ? '0 24px 80px rgba(99, 102, 241, 0.1)'
                    : '0 24px 60px rgba(99, 102, 241, 0.08)',
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    p: { xs: 3, sm: 5 },
                    borderRadius: '15px',
                    background: isDark ? 'rgba(10, 15, 30, 0.9)' : 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    overflow: 'visible',
                  }}
                >
                  <FormatQuoteIcon
                    sx={{
                      position: 'absolute',
                      top: { xs: 12, sm: 20 },
                      right: { xs: 16, sm: 30 },
                      fontSize: { xs: '3rem', sm: '4.5rem' },
                      color: 'rgba(99, 102, 241, 0.12)',
                    }}
                  />

                  <Rating
                    value={current.rating}
                    readOnly
                    size="small"
                    sx={{
                      mb: 2,
                      '& .MuiRating-iconFilled': { color: '#6366F1' },
                      '& .MuiRating-iconEmpty': { color: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)' },
                    }}
                  />

                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '0.95rem', sm: '1.15rem' },
                      fontStyle: 'italic',
                      lineHeight: 1.8,
                      mb: 4,
                      color: 'text.primary',
                      pr: { xs: 0, sm: 4 },
                    }}
                  >
                    &ldquo;{current.content}&rdquo;
                  </Typography>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar
                      src={current.avatar}
                      alt={current.name}
                      sx={{
                        width: { xs: 48, sm: 56 },
                        height: { xs: 48, sm: 56 },
                        border: '2px solid transparent',
                        background: 'linear-gradient(#050816, #050816) padding-box, linear-gradient(135deg, #6366F1, #8B5CF6) border-box',
                      }}
                    />
                    <Box>
                      <Typography variant="h6" sx={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'text.primary', fontSize: { xs: '1rem', sm: '1.15rem' } }}>
                        {current.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                        {current.role}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Box>
            </Box>
          </AnimatePresence>
        </Box>

        <Stack direction="row" spacing={{ xs: 1.5, sm: 2 }} justifyContent="center" alignItems="center" sx={{ mt: { xs: 3, sm: 4 } }}>
          <IconButton
            onClick={() => { handlePrev(); resetTimer(); }}
            aria-label="Previous Testimonial"
            sx={{
              color: 'text.primary',
              width: { xs: 40, sm: 48 },
              height: { xs: 40, sm: 48 },
              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
              background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.8)',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.3s ease',
              '&:hover': { background: 'rgba(99, 102, 241, 0.12)', borderColor: 'primary.main', transform: 'scale(1.08)' },
            }}
          >
            <NavigateBeforeIcon />
          </IconButton>

          <Stack direction="row" spacing={1} alignItems="center">
            {testimonials.map((_, index) => (
              <Box
                key={index}
                onClick={() => handleDotClick(index)}
                role="button"
                tabIndex={0}
                aria-label={`Go to testimonial ${index + 1}`}
                onKeyDown={(e) => e.key === 'Enter' && handleDotClick(index)}
                sx={{
                  width: index === currentIndex ? 28 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: index === currentIndex
                    ? 'linear-gradient(90deg, #6366F1, #8B5CF6)'
                    : isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
                  cursor: 'pointer',
                  transition: 'all 0.35s ease',
                  '&:hover': { opacity: 0.8 },
                }}
              />
            ))}
          </Stack>

          <IconButton
            onClick={() => { handleNext(); resetTimer(); }}
            aria-label="Next Testimonial"
            sx={{
              color: 'text.primary',
              width: { xs: 40, sm: 48 },
              height: { xs: 40, sm: 48 },
              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
              background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.8)',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.3s ease',
              '&:hover': { background: 'rgba(99, 102, 241, 0.12)', borderColor: 'primary.main', transform: 'scale(1.08)' },
            }}
          >
            <NavigateNextIcon />
          </IconButton>
        </Stack>

        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 2,
            color: 'text.secondary',
            letterSpacing: '0.08em',
          }}
        >
          {String(currentIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
        </Typography>
      </Container>
    </Box>
  );
}

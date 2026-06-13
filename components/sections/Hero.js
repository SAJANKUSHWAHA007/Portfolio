'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import HeroBackground from '@/components/sections/HeroBackground';

const words = [
  'Frontend Developer',
  'React Developer',
  'Next.js Developer',
  'Creative Developer',
  'UI Engineer'
];

export default function Hero() {
  const theme = useTheme();
  const isTouch = useMediaQuery('(pointer: coarse)', { noSsr: true });
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const handleType = () => {
      const fullWord = words[currentWordIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
      },
    },
  };

  const handleScrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="home"
      component="section"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: theme.palette.background.default,
        pt: { xs: 8, md: 0 },
      }}
    >
      <HeroBackground />

      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          px: { xs: 2.5, sm: 3 },
        }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ pointerEvents: 'auto' }}
        >
          <Box sx={{ maxWidth: '700px' }}>
            <motion.div variants={itemVariants}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: 'var(--font-heading)',
                  color: 'primary.main',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  mb: 1,
                  fontSize: { xs: '0.7rem', sm: '0.875rem' },
                }}
              >
                Welcome to my digital playground
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.25rem', sm: '4rem', md: '5rem' },
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  mb: 2,
                  color: theme.palette.text.primary,
                }}
              >
                Hi, I'm{' '}
                <Box
                  component="span"
                  className="text-gradient-primary"
                  sx={{ display: 'inline' }}
                >
                  Sajan
                </Box>
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  mb: 4,
                  minHeight: { xs: '48px', sm: '60px' },
                  color: theme.palette.text.secondary,
                }}
              >
                A{' '}
                <Box
                  component="span"
                  sx={{
                    color: 'accent.main',
                    borderRight: `3px solid ${theme.palette.accent.main}`,
                    paddingRight: '6px',
                    animation: 'blink 0.75s step-end infinite',
                    '@keyframes blink': {
                      'from, to': { borderColor: 'transparent' },
                      '50%': { borderColor: theme.palette.accent.main },
                    },
                  }}
                >
                  {currentText}
                </Box>
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ mb: 6 }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  onClick={() => handleScrollTo('#projects')}
                  sx={{
                    fontSize: '1rem',
                    py: 1.4,
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 8px 30px rgba(99, 102, 241, 0.6)',
                    },
                  }}
                >
                  View Projects
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => handleScrollTo('#contact')}
                  sx={{
                    fontSize: '1rem',
                    py: 1.4,
                    borderRadius: '14px',
                    borderColor: 'primary.main',
                    color: 'text.primary',
                    '&:hover': {
                      borderColor: 'secondary.main',
                      background: 'rgba(99, 102, 241, 0.1)',
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  Contact Me
                </Button>
              </Stack>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <IconButton
                  component="a"
                  href="https://www.linkedin.com/in/sajan-kushwaha-9aa52728a/"
                  target="_blank"
                  aria-label="LinkedIn Profile"
                  sx={{
                    color: theme.palette.text.secondary,
                    transition: 'all 0.3s',
                    '&:hover': { color: 'primary.main', transform: 'scale(1.15)' },
                  }}
                >
                  <FaLinkedin size={24} />
                </IconButton>
                <IconButton
                  component="a"
                  href="https://github.com/SajanKushwaha"
                  target="_blank"
                  aria-label="GitHub Profile"
                  sx={{
                    color: theme.palette.text.secondary,
                    transition: 'all 0.3s',
                    '&:hover': { color: 'secondary.main', transform: 'scale(1.15)' },
                  }}
                >
                  <FaGithub size={24} />
                </IconButton>
                <IconButton
                  component="a"
                  href="mailto:sajankushwaha885@gmail.com"
                  aria-label="Send Email"
                  sx={{
                    color: theme.palette.text.secondary,
                    transition: 'all 0.3s',
                    '&:hover': { color: 'accent.main', transform: 'scale(1.15)' },
                  }}
                >
                  <FaEnvelope size={24} />
                </IconButton>
              </Stack>
            </motion.div>
          </Box>
        </motion.div>
      </Container>

      {/* Parallax bottom indicator */}
      <Box
        component={motion.div}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        onClick={() => handleScrollTo('#about')}
        sx={{
          position: 'absolute',
          bottom: 30,
          left: '50%',
          transform: 'translateX(-50%)',
          cursor: 'pointer',
          zIndex: 10,
          display: isTouch ? 'none' : 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          SCROLL DOWN
        </Typography>
        <Box
          sx={{
            width: '24px',
            height: '40px',
            borderRadius: '12px',
            border: `2px solid ${theme.palette.text.secondary}`,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              top: '8px',
              left: '50%',
              width: '4px',
              height: '8px',
              borderRadius: '2px',
              backgroundColor: theme.palette.primary.main,
              transform: 'translateX(-50%)',
            },
          }}
        />
      </Box>
    </Box>
  );
}

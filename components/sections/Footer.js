'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import ParticleBackground from '@/components/ui/ParticleBackground';

const links = [
  { name: 'Home', id: '#home' },
  { name: 'About', id: '#about' },
  { name: 'Skills', id: '#skills' },
  { name: 'Projects', id: '#projects' },
  { name: 'Experience', id: '#experience' },
  { name: 'Testimonials', id: '#testimonials' },
  { name: 'Contact', id: '#contact' },
];

export default function Footer() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const handleBackToTop = () => {
    const element = document.querySelector('#home');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        background: isDark ? '#050816' : '#F8FAFC',
        borderTop: isDark 
          ? '1px solid rgba(255, 255, 255, 0.08)' 
          : '1px solid rgba(0, 0, 0, 0.08)',
        pt: 8,
        pb: 5,
        position: 'relative',
        zIndex: 5,
      }}
    >
      {/* Floating particles inside the footer background */}
      <ParticleBackground absolute />

      {/* Animated gradient divider */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #6366F1, #8B5CF6, #06B6D4, transparent)',
          zIndex: 2,
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {/* Column 1: Brand details & Socials */}
          <Grid size={{ xs: 12, md: 5 }} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                letterSpacing: '.1rem',
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              SAJAN.DEV
            </Typography>
            <Typography
              variant="body2"
              sx={{ 
                color: 'text.secondary', 
                lineHeight: 1.7, 
                mb: 3, 
                maxWidth: { xs: '450px', md: '380px' }, 
                mx: { xs: 'auto', md: 0 } 
              }}
            >
              A passionate Frontend Developer & Creative Technologist focused on building immersive, interactive, and high-performance user interfaces that connect code with creativity.
            </Typography>
            <Stack 
              direction="row" 
              spacing={1.5} 
              justifyContent={{ xs: 'center', md: 'flex-start' }}
              sx={{ mb: { xs: 4, md: 0 } }}
            >
              {[
                { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/sajan-kushwaha-9aa52728a/', color: '#0A66C2', label: 'LinkedIn' },
                { Icon: FaGithub, href: 'https://github.com/SajanKushwaha', color: '#24292e', label: 'GitHub' },
                { Icon: FaEnvelope, href: 'mailto:sajankushwaha885@gmail.com', color: '#EA4335', label: 'Email' },
              ].map(({ Icon, href, color, label }) => (
                <IconButton
                  key={label}
                  component="a"
                  href={href}
                  target={href.startsWith('mailto') ? '_self' : '_blank'}
                  sx={{
                    color: 'text.secondary',
                    border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'}`,
                    borderRadius: '12px',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      color: '#FFFFFF',
                      background: color,
                      borderColor: color,
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 20px ${color}40`,
                    },
                  }}
                  aria-label={label}
                >
                  <Icon size={18} />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Column 2: Quick links */}
          <Grid size={{ xs: 12, sm: 6, md: 3.5 }} sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                mb: 2.5,
                color: 'text.primary',
              }}
            >
              Navigation
            </Typography>
            <Grid container spacing={1.5} sx={{ maxWidth: { xs: '250px', sm: '100%' }, mx: 'auto' }}>
              {links.map((link) => (
                <Grid key={link.name} size={{ xs: 6, sm: 12 }}>
                  <Link
                    href={link.id}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    underline="none"
                    sx={{
                      display: 'inline-flex',
                      color: 'text.secondary',
                      fontSize: '0.92rem',
                      fontWeight: 500,
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        color: 'primary.main',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    {link.name}
                  </Link>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Column 3: Contact details */}
          <Grid size={{ xs: 12, sm: 6, md: 3.5 }} sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                mb: 2.5,
                color: 'text.primary',
              }}
            >
              Say Hello
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              Email me at:
            </Typography>
            <Link
              href="mailto:sajankushwaha885@gmail.com"
              underline="none"
              sx={{
                display: 'block',
                color: 'primary.main',
                fontSize: '0.95rem',
                fontWeight: 600,
                mb: 3,
                transition: 'opacity 0.2s',
                '&:hover': { opacity: 0.8 },
              }}
            >
              sajankushwaha885@gmail.com
            </Link>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              Based in:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
              India
            </Typography>
          </Grid>
        </Grid>

        {/* Copyright & Back to Top details */}
        <Box
          sx={{
            borderTop: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'}`,
            pt: 4,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2.5,
            textAlign: { xs: 'center', sm: 'left' },
          }}
        >
          <Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
              &copy; {new Date().getFullYear()} Sajan Kushwaha. All rights reserved.
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', opacity: 0.8 }}>
              Crafted with ❤️ using Next.js & Material UI.
            </Typography>
          </Box>

          <IconButton
            onClick={handleBackToTop}
            sx={{
              background: 'rgba(99, 102, 241, 0.1)',
              color: 'primary.main',
              border: `1px solid ${theme.palette.primary.main}30`,
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                color: '#FFFFFF',
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 20px rgba(99, 102, 241, 0.4)',
              },
            }}
            aria-label="Back to Top"
          >
            <KeyboardArrowUpIcon />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
}

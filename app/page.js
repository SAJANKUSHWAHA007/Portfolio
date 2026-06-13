'use client';
import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';

// Import UI elements
import Navbar from '@/components/ui/Navbar';
import CustomCursor from '@/components/ui/CustomCursor';
import ParticleBackground from '@/components/ui/ParticleBackground';

// Import sections
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box 
      sx={{ 
        position: 'relative', 
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      {/* Premium Background Grid System */}
      <div className={isDark ? 'grid-bg' : 'light-grid-bg'} />
      
      {/* Noise overlay texture */}
      <div className="noise-overlay" />

      {/* Global Particle Background */}
      <ParticleBackground />

      {/* Lagging mouse-glow effect */}
      <CustomCursor />

      {/* Main Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <Box component="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Testimonials />
        <Contact />
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
}

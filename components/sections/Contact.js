'use client';
import React, { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Box from '@mui/material/Box';
import ParticleBackground from '@/components/ui/ParticleBackground';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import { useTheme } from '@mui/material/styles';
import emailjs from '@emailjs/browser';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const ContactScene = dynamic(() => import('../3d/ContactScene'), { ssr: false });

const SOCIAL_LINKS = [
  { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/sajan-kushwaha-9aa52728a/', label: 'LinkedIn', hoverColor: 'primary.main' },
  { Icon: FaGithub, href: 'https://github.com/SajanKushwaha', label: 'GitHub', hoverColor: 'secondary.main' },
  { Icon: FaEnvelope, href: 'mailto:sajankushwaha885@gmail.com', label: 'Email', hoverColor: 'accent.main' },
];

function ContactInfoCard({ icon: Icon, label, value, href, accentBg, accentColor, isDark }) {
  const content = (
    <Stack
      direction="row"
      spacing={2.5}
      alignItems="center"
      sx={{
        p: 2.5,
        borderRadius: 3,
        background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.7)',
        border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(0,0,0,0.06)',
        backdropFilter: 'blur(12px)',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: href ? 'pointer' : 'default',
        '&:hover': href ? {
          transform: 'translateX(6px)',
          borderColor: isDark ? 'rgba(99,102,241,0.35)' : 'rgba(99,102,241,0.25)',
          boxShadow: isDark
            ? '0 8px 32px rgba(99, 102, 241, 0.12)'
            : '0 8px 32px rgba(99, 102, 241, 0.08)',
        } : {},
      }}
    >
      <Box
        sx={{
          width: 52,
          height: 52,
          borderRadius: '16px',
          background: accentBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: accentColor,
          flexShrink: 0,
          boxShadow: `0 0 20px ${accentBg}`,
        }}
      >
        <Icon size={22} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            fontWeight: 600,
            fontSize: '0.7rem',
          }}
        >
          {label}
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            fontSize: { xs: '0.9rem', sm: '1rem' },
            wordBreak: 'break-all',
          }}
        >
          {value}
        </Typography>
      </Box>
      {href && (
        <FaArrowRight
          size={14}
          style={{ marginLeft: 'auto', opacity: 0.4, flexShrink: 0 }}
        />
      )}
    </Stack>
  );

  if (href) {
    return (
      <Box
        component="a"
        href={href}
        target={href.startsWith('mailto') ? undefined : '_blank'}
        rel="noopener noreferrer"
        sx={{ textDecoration: 'none', display: 'block' }}
      >
        {content}
      </Box>
    );
  }

  return content;
}

export default function Contact() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const formRef = useRef();
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const formCardRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '14px',
      background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
      transition: 'all 0.3s ease',
      '& fieldset': {
        borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      },
      '&:hover fieldset': {
        borderColor: isDark ? 'rgba(99,102,241,0.4)' : 'rgba(99,102,241,0.3)',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#6366F1',
        borderWidth: '1px',
        boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.15)',
      },
    },
    '& .MuiInputLabel-root': {
      color: 'text.secondary',
      '&.Mui-focused': { color: 'primary.main' },
    },
    '& .MuiOutlinedInput-input': {
      color: 'text.primary',
      fontSize: '0.95rem',
    },
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(leftColRef.current, {
        opacity: 0,
        x: -40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from(formCardRef.current, {
        opacity: 0,
        x: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_demo';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_demo';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'public_demo';

    try {
      if (serviceId === 'service_demo') {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
          },
          publicKey
        );
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      id="contact"
      ref={sectionRef}
      component="section"
      sx={{
        py: { xs: 12, md: 16 },
        position: 'relative',
        background: isDark ? '#050816' : '#F8FAFC',
        overflow: 'hidden',
      }}
    >
      {/* Floating particles inside the contact background */}
      <ParticleBackground absolute />
      {/* Ambient background layers */}
      <Box
        sx={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 65%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '-10%',
          right: '-5%',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 65%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '40%',
          right: '30%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(30px)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Section header */}
        <Box sx={{ mb: { xs: 6, md: 8 }, textAlign: 'center' }}>
          <Chip
            label="Contact"
            size="small"
            sx={{
              mb: 2,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontSize: '0.7rem',
              background: isDark ? 'rgba(99,102,241,0.12)' : 'rgba(99,102,241,0.08)',
              color: 'primary.main',
              border: '1px solid rgba(99,102,241,0.25)',
            }}
          />
          <Typography
            variant="h3"
            sx={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              mb: 2,
              color: 'text.primary',
              fontSize: { xs: '2rem', md: '2.75rem' },
            }}
          >
            Get In{' '}
            <Box component="span" className="text-gradient-primary">
              Touch
            </Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 480,
              mx: 'auto',
              mb: 3,
              lineHeight: 1.7,
            }}
          >
            Have a project in mind or want to collaborate? Drop me a message and I&apos;ll respond promptly.
          </Typography>
          <Box
            sx={{
              width: 80,
              height: 4,
              background: 'linear-gradient(90deg, #6366F1, #8B5CF6, #06B6D4)',
              margin: '0 auto',
              borderRadius: 2,
            }}
          />
        </Box>

        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="stretch">
          {/* Left column */}
          <Grid size={{ xs: 12, md: 5 }} ref={leftColRef}>
            <Stack spacing={4} sx={{ height: '100%' }}>
              <Box>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: '#22C55E',
                      boxShadow: '0 0 12px rgba(34, 197, 94, 0.6)',
                      animation: 'pulse-dot 2s ease-in-out infinite',
                      '@keyframes pulse-dot': {
                        '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                        '50%': { opacity: 0.6, transform: 'scale(0.85)' },
                      },
                    }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#22C55E',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      fontSize: '0.75rem',
                    }}
                  >
                    Available for opportunities
                  </Typography>
                </Stack>

                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    mb: 2,
                    color: 'text.primary',
                    fontSize: { xs: '1.75rem', md: '2rem' },
                  }}
                >
                  Let&apos;s{' '}
                  <Box component="span" className="text-gradient-primary">
                    Collaborate
                  </Box>
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                  I&apos;m open to freelance work, full-time roles, and interesting project collaborations.
                  Whether you have a question or just want to say hi — my inbox is always open.
                </Typography>
              </Box>

              <Stack spacing={2}>
                <ContactInfoCard
                  icon={FaEnvelope}
                  label="Email"
                  value="sajankushwaha885@gmail.com"
                  href="mailto:sajankushwaha885@gmail.com"
                  accentBg="rgba(99, 102, 241, 0.15)"
                  accentColor="#6366F1"
                  isDark={isDark}
                />
                <ContactInfoCard
                  icon={FaMapMarkerAlt}
                  label="Location"
                  value="Vapi, Gujarat, India"
                  accentBg="rgba(6, 182, 212, 0.15)"
                  accentColor="#06B6D4"
                  isDark={isDark}
                />
              </Stack>

              {/* 3D visual container */}
              <Box
                sx={{
                  flexGrow: 1,
                  minHeight: 300,
                  p: '1px',
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.4) 0%, rgba(139,92,246,0.2) 50%, rgba(6,182,212,0.35) 100%)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <Box
                  sx={{
                    height: '100%',
                    minHeight: 298,
                    borderRadius: '15px',
                    background: isDark
                      ? 'radial-gradient(ellipse at 50% 80%, rgba(99,102,241,0.08) 0%, rgba(5,8,22,0.95) 70%)'
                      : 'radial-gradient(ellipse at 50% 80%, rgba(99,102,241,0.06) 0%, rgba(248,250,252,0.98) 70%)',
                    backdropFilter: 'blur(12px)',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      zIndex: 2,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 2,
                      background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.8)',
                      border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.65rem', letterSpacing: '0.1em' }}>
                      3D INTERACTIVE
                    </Typography>
                  </Box>
                  <ContactScene />
                </Box>
              </Box>
            </Stack>
          </Grid>

          {/* Form column */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              ref={formCardRef}
              sx={{
                p: '1px',
                borderRadius: 5,
                height: '100%',
                background: isDark
                  ? 'linear-gradient(145deg, rgba(99,102,241,0.45) 0%, rgba(139,92,246,0.2) 40%, rgba(6,182,212,0.3) 100%)'
                  : 'linear-gradient(145deg, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.15) 40%, rgba(6,182,212,0.2) 100%)',
                boxShadow: isDark
                  ? '0 24px 80px rgba(99, 102, 241, 0.12), 0 0 0 1px rgba(255,255,255,0.04) inset'
                  : '0 24px 80px rgba(99, 102, 241, 0.08)',
              }}
            >
              <Box
                sx={{
                  p: { xs: 3.5, md: 5 },
                  borderRadius: '19px',
                  height: '100%',
                  background: isDark
                    ? 'rgba(10, 15, 30, 0.85)'
                    : 'rgba(255, 255, 255, 0.92)',
                  backdropFilter: 'blur(24px)',
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                  <Box>
                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 700,
                        color: 'text.primary',
                        fontSize: { xs: '1.5rem', md: '1.75rem' },
                      }}
                    >
                      Send Message
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      Fill out the form and I&apos;ll get back within 24 hours
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.15) 100%)',
                      border: '1px solid rgba(99,102,241,0.25)',
                      display: { xs: 'none', sm: 'flex' },
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'primary.main',
                    }}
                  >
                    <FaEnvelope size={18} />
                  </Box>
                </Stack>

                {status === 'success' && (
                  <Alert
                    severity="success"
                    sx={{
                      mb: 3,
                      borderRadius: 3,
                      background: 'rgba(34, 197, 94, 0.08)',
                      border: '1px solid rgba(34, 197, 94, 0.2)',
                    }}
                  >
                    Thank you! Your message was sent successfully. I&apos;ll get back to you shortly.
                  </Alert>
                )}

                {status === 'error' && (
                  <Alert
                    severity="error"
                    sx={{
                      mb: 3,
                      borderRadius: 3,
                      background: 'rgba(239, 68, 68, 0.08)',
                      border: '1px solid rgba(239, 68, 68, 0.2)',
                    }}
                  >
                    Oops! Something went wrong while sending the email. Please try again.
                  </Alert>
                )}

                <Box component="form" ref={formRef} onSubmit={handleSubmit} noValidate>
                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Your Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        error={!!errors.name}
                        helperText={errors.name}
                        variant="outlined"
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Your Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        error={!!errors.email}
                        helperText={errors.email}
                        variant="outlined"
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        error={!!errors.subject}
                        helperText={errors.subject}
                        variant="outlined"
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Message"
                        name="message"
                        multiline
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        error={!!errors.message}
                        helperText={errors.message}
                        variant="outlined"
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        endIcon={!loading && <FaArrowRight size={14} />}
                        sx={{
                          py: 1.8,
                          borderRadius: '14px',
                          fontSize: '1rem',
                          fontWeight: 600,
                          textTransform: 'none',
                          background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 50%, #6366F1 100%)',
                          backgroundSize: '200% auto',
                          boxShadow: '0 8px 32px rgba(99, 102, 241, 0.35)',
                          transition: 'all 0.4s ease',
                          position: 'relative',
                          overflow: 'hidden',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
                            transform: 'translateX(-100%)',
                            transition: 'transform 0.6s ease',
                          },
                          '&:hover': {
                            backgroundPosition: 'right center',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 12px 40px rgba(99, 102, 241, 0.5)',
                            '&::before': { transform: 'translateX(100%)' },
                          },
                          '&:disabled': {
                            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                          },
                        }}
                      >
                        {loading ? (
                          <CircularProgress size={24} color="inherit" />
                        ) : (
                          'Send Message'
                        )}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>

                {/* Social links */}
                <Box
                  sx={{
                    mt: 4,
                    pt: 4,
                    borderTop: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
                    textAlign: 'center',
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', mb: 2.5, fontSize: '0.85rem' }}
                  >
                    Or connect via social platforms
                  </Typography>
                  <Stack direction="row" spacing={2} justifyContent="center">
                    {SOCIAL_LINKS.map(({ Icon, href, label, hoverColor }) => (
                      <IconButton
                        key={label}
                        component="a"
                        href={href}
                        target={href.startsWith('mailto') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        aria-label={label}
                        sx={{
                          width: 48,
                          height: 48,
                          color: 'text.secondary',
                          background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                          border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                          backdropFilter: 'blur(8px)',
                          transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                          '&:hover': {
                            color: hoverColor,
                            borderColor: hoverColor,
                            background: isDark ? 'rgba(99,102,241,0.1)' : 'rgba(99,102,241,0.06)',
                            transform: 'translateY(-4px)',
                            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.2)',
                          },
                        }}
                      >
                        <Icon size={18} />
                      </IconButton>
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

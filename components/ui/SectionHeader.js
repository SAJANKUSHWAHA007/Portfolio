'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { useTheme } from '@mui/material/styles';

export default function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  headerRef,
  sx = {},
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box ref={headerRef} sx={{ mb: { xs: 5, md: 8 }, textAlign: 'center', ...sx }}>
      {badge && (
        <Chip
          label={badge}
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
      )}
      <Typography
        variant="h3"
        sx={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 800,
          mb: subtitle ? 1.5 : 2,
          color: 'text.primary',
          fontSize: { xs: '1.85rem', sm: '2.25rem', md: '2.75rem' },
          px: { xs: 1, sm: 0 },
        }}
      >
        {title}{' '}
        {highlight && (
          <Box component="span" className="text-gradient-primary">
            {highlight}
          </Box>
        )}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            maxWidth: 560,
            mx: 'auto',
            mb: 3,
            lineHeight: 1.7,
            fontSize: { xs: '0.95rem', md: '1rem' },
            px: { xs: 2, sm: 0 },
          }}
        >
          {subtitle}
        </Typography>
      )}
      <Box
        sx={{
          width: { xs: 60, md: 80 },
          height: 4,
          background: 'linear-gradient(90deg, #6366F1, #8B5CF6, #06B6D4)',
          margin: '0 auto',
          borderRadius: 2,
        }}
      />
    </Box>
  );
}

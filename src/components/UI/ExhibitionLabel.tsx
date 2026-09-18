import React from 'react';
import Box from '@mui/material/Box';
import MuseumOutlinedIcon from '@mui/icons-material/MuseumOutlined';
import { layoutTokens } from './layoutTokens';

export const ExhibitionLabel = ({
  title,
  subtitle,
  onClick,
}: {
  title: React.ReactNode;
  subtitle: React.ReactNode;
  onClick?: () => void;
}) => (
  <Box sx={{ display: 'flex', marginBottom: '15px' }}>
    <Box sx={{ width: layoutTokens.INDENT, flexShrink: 0 }} />

    <Box
      onClick={onClick}
      sx={{
        display: 'inline-flex',
        alignItems: 'flex-start',
        gap: { xs: '8px', md: '10px' },
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        borderRadius: '20px',
        padding: { xs: '10px 16px', md: '10px 18px' },
        maxWidth: '100%',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'background-color 0.15s ease',
        '&:hover': onClick ? {
          backgroundColor: 'rgba(0, 0, 0, 0.09)',
        } : undefined,
        '&:active': onClick ? {
          backgroundColor: 'rgba(0, 0, 0, 0.12)',
        } : undefined,
      }}
    >
      <MuseumOutlinedIcon sx={{
        fontSize: { xs: '18px', md: '20px' },
        color: '#000',
        flexShrink: 0,
        marginTop: '2px',
      }} />

      <Box>
        <Box sx={{
          fontFamily: "'Inter', sans-serif",
          fontSize: { xs: '16px', md: '14px' },
          fontWeight: 600,
          letterSpacing: '0.02em',
          lineHeight: 1.25,
          textTransform: 'uppercase',
          color: '#000',
        }}>
          {title}
        </Box>
        <Box sx={{
          fontFamily: "'Inter', sans-serif",
          fontSize: { xs: '16px', md: '14px' },
          fontWeight: 500,
          letterSpacing: '0',
          lineHeight: 1.25,
          color: 'rgba(0, 0, 0, 0.55)',
          marginTop: '2px',
        }}>
          {subtitle}
        </Box>
      </Box>
    </Box>
  </Box>
);

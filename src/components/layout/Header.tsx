import React from 'react';
import { Box, Typography, IconButton, Tooltip } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';

interface HeaderProps {
  title: string;
  version?: string;
  breadcrumb?: string;
  showHomeButton?: boolean;
}

export default function Header({ 
  title, 
  version = '[02.9.0005]', 
  breadcrumb,
  showHomeButton = true 
}: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleTitleClick = () => {
    if (!isHomePage) {
      navigate('/');
    }
  };

  return (
    <Box>
      <Box
        sx={{
          backgroundColor: '#1565c0',
          color: '#ffffff',
          py: 1.5,
          px: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          {showHomeButton && !isHomePage && (
            <Tooltip title="Voltar para página inicial">
              <IconButton
                onClick={handleHomeClick}
                sx={{
                  color: '#ffffff',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <HomeIcon />
              </IconButton>
            </Tooltip>
          )}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              cursor: isHomePage ? 'default' : 'pointer',
              '&:hover': isHomePage ? {} : {
                opacity: 0.9,
                textDecoration: 'underline',
              },
            }}
            onClick={handleTitleClick}
          >
            {title} {version}
          </Typography>
        </Box>
      </Box>
      {breadcrumb && (
        <Box
          sx={{
            backgroundColor: '#f5f5f5',
            py: 1,
            px: 3,
            borderBottom: '1px solid #e0e0e0',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          {!isHomePage && (
            <Typography
              variant="body2"
              sx={{
                color: '#1976d2',
                cursor: 'pointer',
                '&:hover': {
                  textDecoration: 'underline',
                },
              }}
              onClick={handleHomeClick}
            >
              Início
            </Typography>
          )}
          {!isHomePage && breadcrumb && (
            <Typography variant="body2" color="text.secondary">
              {' / '}
            </Typography>
          )}
          <Typography variant="body2" color="text.secondary">
            {breadcrumb}
          </Typography>
        </Box>
      )}
    </Box>
  );
}


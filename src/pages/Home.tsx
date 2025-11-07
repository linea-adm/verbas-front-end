import React from 'react';
import { Box, Container, Typography, Card, CardContent, CardActionArea, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import AccountTreeIcon from '@mui/icons-material/AccountTree';

interface MenuCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  route: string;
  color: string;
}

const menuCards: MenuCard[] = [
  {
    title: 'Solicitação de Verbas',
    description: 'Gerencie as solicitações de verbas do sistema',
    icon: <AssignmentIcon sx={{ fontSize: 60 }} />,
    route: '/verbas/solicitacao',
    color: '#1976d2',
  },
  {
    title: 'Verbas por Cliente',
    description: 'Visualize e gerencie verbas disponíveis por cliente',
    icon: <PeopleIcon sx={{ fontSize: 60 }} />,
    route: '/verbas/valores-disponiveis',
    color: '#2e7d32',
  },
  {
    title: 'Solicitação por CC',
    description: 'Gerencie solicitações de verba por centro de custo',
    icon: <AccountTreeIcon sx={{ fontSize: 60 }} />,
    route: '/verbas/automacao',
    color: '#ed6c02',
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header title="Verbas Por Cliente" breadcrumb="TOTVS | Faturamento" showHomeButton={false} />
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, color: '#1a1a1a' }}>
            Sistema de Gestão de Verbas
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            Selecione uma das opções abaixo para gerenciar suas verbas
          </Typography>
        </Box>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={4}
          sx={{ justifyContent: 'center', alignItems: 'stretch' }}
        >
          {menuCards.map((card, index) => (
            <Box key={index} sx={{ flex: 1, minWidth: { xs: '100%', md: 300 } }}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: `0 12px 24px rgba(0, 0, 0, 0.15)`,
                  },
                }}
              >
                <CardActionArea
                  onClick={() => navigate(card.route)}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    p: 3,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      mb: 3,
                      color: card.color,
                    }}
                  >
                    {card.icon}
                  </Box>
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center', px: 0 }}>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, color: '#1a1a1a' }}>
                      {card.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {card.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}


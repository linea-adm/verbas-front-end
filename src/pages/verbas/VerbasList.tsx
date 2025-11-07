import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Stack,
  Button,
  TextField,
  AppBar,
  Toolbar,
  Container,
  InputAdornment,
  Chip,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import AssignmentIcon from '@mui/icons-material/Assignment';

type VerbaItem = {
  id: number;
  codigo: string;
  descricao: string;
  categoria: string;
  valor: number;
};

const columns: GridColDef<VerbaItem>[] = [
  { field: 'codigo', headerName: 'Código', flex: 0.6, minWidth: 120 },
  { field: 'descricao', headerName: 'Descrição', flex: 1.4, minWidth: 220 },
  { field: 'categoria', headerName: 'Categoria', flex: 1, minWidth: 160 },
  {
    field: 'valor',
    headerName: 'Valor',
    type: 'number',
    flex: 0.6,
    minWidth: 140,
    valueFormatter: (params: any) => {
      if (!params || params.value === null || params.value === undefined) return '';
      if (typeof params.value === 'number') {
        return params.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
      }
      return '';
    },
  },
];

const mockRows: VerbaItem[] = [
  { id: 1, codigo: 'VB001', descricao: 'Verba de Marketing', categoria: 'Marketing', valor: 15000 },
  { id: 2, codigo: 'VB002', descricao: 'Verba Operacional', categoria: 'Operacional', valor: 32000 },
  { id: 3, codigo: 'VB003', descricao: 'Verba de TI', categoria: 'Tecnologia', valor: 54000 },
  { id: 4, codigo: 'VB004', descricao: 'Verba de RH', categoria: 'Pessoas', valor: 21000 },
];

export default function VerbasList() {
  const [search, setSearch] = React.useState('');

  const filteredRows = React.useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return mockRows;
    return mockRows.filter(
      (row) =>
        row.codigo.toLowerCase().includes(term) ||
        row.descricao.toLowerCase().includes(term) ||
        row.categoria.toLowerCase().includes(term)
    );
  }, [search]);

  const totalValue = React.useMemo(() => {
    return filteredRows.reduce((sum, row) => sum + row.valor, 0);
  }, [filteredRows]);

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <AssignmentIcon sx={{ mr: 2, color: 'primary.main' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Sistema de Verbas
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" sx={{ mb: 1 }}>
              Solicitação de Verba
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Gerencie suas solicitações de verba de forma simples e eficiente
            </Typography>
          </Box>

          <Paper elevation={0} sx={{ p: 3 }}>
            <Stack spacing={3}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                alignItems={{ xs: 'stretch', sm: 'center' }}
              >
                <TextField
                  label="Buscar"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Código, descrição ou categoria"
                  size="medium"
                  sx={{ flex: 1, maxWidth: { sm: 400 } }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <Box sx={{ flex: 1, display: { xs: 'none', sm: 'block' } }} />
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  sx={{ whiteSpace: 'nowrap', minWidth: { xs: '100%', sm: 'auto' } }}
                >
                  Nova Solicitação
                </Button>
              </Stack>

              {filteredRows.length > 0 && (
                <Box>
                  <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" gap={1}>
                    <Typography variant="body2" color="text.secondary">
                      Total de itens:
                    </Typography>
                    <Chip label={filteredRows.length} size="small" color="primary" variant="outlined" />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      Valor total:
                    </Typography>
                    <Chip
                      label={totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </Stack>
                </Box>
              )}
            </Stack>
          </Paper>

          <Paper elevation={0} sx={{ height: 600, width: '100%' }}>
            <DataGrid
              rows={filteredRows}
              columns={columns}
              initialState={{
                pagination: { paginationModel: { page: 0, pageSize: 10 } },
              }}
              pageSizeOptions={[10, 25, 50]}
              disableRowSelectionOnClick
              sx={{
                border: 'none',
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: '#f8fafc',
                },
              }}
            />
          </Paper>

          {filteredRows.length === 0 && search && (
            <Paper elevation={0} sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Nenhum resultado encontrado
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tente ajustar os termos de busca
              </Typography>
            </Paper>
          )}
        </Stack>
      </Container>
    </Box>
  );
}



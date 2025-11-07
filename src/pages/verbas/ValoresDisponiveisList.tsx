import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import { ListActionButtons } from '../../components/common/ActionButtons';
import { ValoresDisponiveisCliente } from '../../types/verbas';

const columns: GridColDef<ValoresDisponiveisCliente>[] = [
  {
    field: 'ccCliente',
    headerName: 'CC CLIENTE',
    flex: 0.8,
    minWidth: 100,
  },
  {
    field: 'anoDaLiber',
    headerName: 'ANO DA LIBER',
    flex: 0.8,
    minWidth: 120,
  },
  {
    field: 'tipoVerba',
    headerName: 'TIPO VERBA',
    flex: 1,
    minWidth: 130,
  },
  {
    field: 'codCliente',
    headerName: 'COD CLIENTE',
    flex: 0.8,
    minWidth: 120,
  },
  {
    field: 'nomeCliente',
    headerName: 'NOME CLIENTE',
    flex: 2,
    minWidth: 300,
  },
  {
    field: 'saldo',
    headerName: 'SALDO',
    type: 'number',
    flex: 1,
    minWidth: 120,
    valueFormatter: (params: any) => {
      if (!params || params.value === null || params.value === undefined) return '';
      if (typeof params.value === 'number') {
        return params.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
      return '';
    },
  },
  {
    field: 'totalLib',
    headerName: 'TOTAL LIB',
    type: 'number',
    flex: 1,
    minWidth: 130,
    valueFormatter: (params: any) => {
      if (!params || params.value === null || params.value === undefined) return '';
      if (typeof params.value === 'number') {
        return params.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
      return '';
    },
  },
  {
    field: 'acordoArker',
    headerName: 'ACORDO ARKER',
    type: 'number',
    flex: 0.8,
    minWidth: 120,
  },
  {
    field: 'ordemArker',
    headerName: 'ORDEM ARKER',
    flex: 0.8,
    minWidth: 120,
  },
  {
    field: 'vlrEmp',
    headerName: 'VLR. EMP.',
    type: 'number',
    flex: 1,
    minWidth: 120,
    valueFormatter: (params: any) => {
      if (!params || params.value === null || params.value === undefined) return '';
      if (typeof params.value === 'number') {
        return params.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
      return '';
    },
  },
  {
    field: 'grupoVerba',
    headerName: 'Grupo Verba',
    flex: 1,
    minWidth: 130,
  },
];

const mockRows: ValoresDisponiveisCliente[] = [
  {
    id: 1,
    anoDaLiber: 2023,
    tipoVerba: 'BON',
    codCliente: '000001',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    saldo: 346.66,
    totalLib: 346.66,
    acordoArker: 156,
    vlrEmp: 0,
  },
  {
    id: 2,
    anoDaLiber: 2023,
    tipoVerba: 'BON',
    codCliente: '000001',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    saldo: 0,
    totalLib: 3543.93,
    acordoArker: 142,
    vlrEmp: 11045.82,
  },
  {
    id: 3,
    anoDaLiber: 2023,
    tipoVerba: 'BON',
    codCliente: '000001',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    saldo: 1128.25,
    totalLib: 4290.17,
    acordoArker: 264,
    vlrEmp: 5404.16,
  },
  {
    id: 4,
    anoDaLiber: 2023,
    tipoVerba: 'BON',
    codCliente: '000001',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    saldo: 0.07,
    totalLib: 9334.66,
    acordoArker: 484,
    vlrEmp: 9334.59,
  },
];

export default function ValoresDisponiveisList() {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = React.useState<ValoresDisponiveisCliente | null>(null);

  const handleIncluir = () => {
    navigate('/verbas/cliente-centro-custo/incluir');
  };

  const handleAlterar = () => {
    if (selectedRow) {
      navigate(`/verbas/cliente-centro-custo/alterar/${selectedRow.id}`);
    }
  };

  const handleVisualizar = () => {
    if (selectedRow) {
      navigate(`/verbas/cliente-centro-custo/visualizar/${selectedRow.id}`);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header title="Verbas Por Cliente" breadcrumb="TOTVS | Faturamento" />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            Valores disponíveis por Clientes
          </Typography>
          <ListActionButtons
            onIncluir={handleIncluir}
            onAlterar={handleAlterar}
            onVisualizar={handleVisualizar}
            disabled={{
              alterar: !selectedRow,
              visualizar: !selectedRow,
            }}
          />
        </Box>

        <Paper elevation={0} sx={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={mockRows}
            columns={columns}
            initialState={{
              pagination: { paginationModel: { page: 0, pageSize: 25 } },
            }}
            pageSizeOptions={[10, 25, 50, 100]}
            disableRowSelectionOnClick
            onRowSelectionModelChange={(newSelection) => {
              if (Array.isArray(newSelection) && newSelection.length > 0) {
                const row = mockRows.find((r) => r.id === newSelection[0]);
                setSelectedRow(row || null);
              } else {
                setSelectedRow(null);
              }
            }}
            checkboxSelection
            sx={{
              border: 'none',
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#e0e0e0',
                fontWeight: 600,
              },
            }}
          />
        </Paper>
      </Container>
    </Box>
  );
}


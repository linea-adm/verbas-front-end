import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import { ListActionButtons } from '../../components/common/ActionButtons';
import { AutomacaoVerbas } from '../../types/verbas';

const columns: GridColDef<AutomacaoVerbas>[] = [
  {
    field: 'anoValidade',
    headerName: 'ANO VALIDADE',
    flex: 0.8,
    minWidth: 120,
  },
  {
    field: 'ccVerba',
    headerName: 'CC.VERBA',
    flex: 0.8,
    minWidth: 100,
  },
  {
    field: 'nomeCC',
    headerName: 'NOME CC',
    flex: 1.5,
    minWidth: 200,
  },
  {
    field: 'tipoVerba',
    headerName: 'TIPO VERBA',
    flex: 1,
    minWidth: 130,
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

const mockRows: AutomacaoVerbas[] = [
  {
    id: 1,
    anoValidade: 2019,
    ccVerba: '11111',
    nomeCC: 'DIRETOR PRESIDENTE',
    saldo: 346.66,
    totalLib: 346.66,
    ordemArker: '156',
    vlrEmp: 0,
  },
  {
    id: 2,
    anoValidade: 2020,
    ccVerba: '11111',
    nomeCC: 'DIRETOR PRESIDENTE',
    tipoVerba: 'BONIFICACAO',
    saldo: 0,
    totalLib: 3543.93,
    vlrEmp: 11045.82,
  },
  {
    id: 3,
    anoValidade: 2021,
    ccVerba: '11111',
    nomeCC: 'DIRETOR PRESIDENTE',
    tipoVerba: 'BONIFICACAO',
    saldo: 1128.25,
    totalLib: 4290.17,
    vlrEmp: 5404.16,
  },
  {
    id: 4,
    anoValidade: 2022,
    ccVerba: '11111',
    nomeCC: 'DIRETOR PRESIDENTE',
    tipoVerba: 'BONIFICACAO',
    saldo: 0.07,
    totalLib: 9334.66,
    vlrEmp: 9334.59,
  },
  {
    id: 5,
    anoValidade: 2019,
    ccVerba: '12112',
    nomeCC: 'ADMINISTRATIVO',
    tipoVerba: 'BONIFICACAO',
    saldo: 335.11,
    totalLib: 4219.31,
    ordemArker: '142',
    vlrEmp: 3884.2,
  },
];

export default function AutomacaoVerbasList() {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = React.useState<AutomacaoVerbas | null>(null);

  const handleIncluir = () => {
    navigate('/verbas/automacao/incluir');
  };

  const handleAlterar = () => {
    if (selectedRow) {
      navigate(`/verbas/automacao/alterar/${selectedRow.id}`);
    }
  };

  const handleVisualizar = () => {
    if (selectedRow) {
      navigate(`/verbas/automacao/visualizar/${selectedRow.id}`);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header title="Verbas Por Cliente" breadcrumb="TOTVS | Faturamento" />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            Automacao de Verbas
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


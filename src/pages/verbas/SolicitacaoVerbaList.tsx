import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/layout/Header';
import { ListActionButtons } from '../../components/common/ActionButtons';
import { SolicitacaoVerba } from '../../types/verbas';

const columns: GridColDef<SolicitacaoVerba>[] = [
  {
    field: 'anoValidade',
    headerName: 'ANO VALIDADE',
    flex: 0.8,
    minWidth: 120,
    headerAlign: 'left',
  },
  {
    field: 'ccVerba',
    headerName: 'CC.VERBA',
    flex: 0.8,
    minWidth: 100,
  },
  {
    field: 'nomeCliente',
    headerName: 'NOME CLIENTE',
    flex: 2,
    minWidth: 300,
  },
  {
    field: 'tipoVerba',
    headerName: 'TIPO VERBA',
    flex: 1,
    minWidth: 150,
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
    field: 'motivo',
    headerName: 'MOTIVO',
    flex: 1,
    minWidth: 150,
  },
  {
    field: 'segundaUnidadeMedida',
    headerName: 'SEGUNDA UNIDADE DE MEDIDA',
    flex: 1.2,
    minWidth: 180,
  },
  {
    field: 'descontoPorItem',
    headerName: 'DESCONTO POR ITEM',
    type: 'number',
    flex: 1,
    minWidth: 150,
    valueFormatter: (params: any) => {
      if (!params || params.value === null || params.value === undefined) return '';
      if (typeof params.value === 'number') {
        return params.value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
      return '';
    },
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
];

const mockRows: SolicitacaoVerba[] = [
  {
    id: 1,
    anoValidade: 2019,
    ccVerba: '11111',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    saldo: 346.66,
    motivo: '346,66 447',
    descontoPorItem: 0,
    vlrEmp: 0,
  },
  {
    id: 2,
    anoValidade: 2020,
    ccVerba: '11111',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    tipoVerba: 'BONIFICACAO',
    saldo: 0,
    motivo: '3.543,93',
    vlrEmp: 11045.82,
  },
  {
    id: 3,
    anoValidade: 2021,
    ccVerba: '11111',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    tipoVerba: 'BONIFICACAO',
    saldo: 1128.25,
    motivo: '4.290,17',
    vlrEmp: 5404.16,
  },
  {
    id: 4,
    anoValidade: 2022,
    ccVerba: '12112',
    nomeCliente: 'LINEA ALIMENTOS INSDUSTRIA E COMERCI',
    tipoVerba: 'BONIFICACAO',
    saldo: 0.07,
    motivo: '9.334,66',
    vlrEmp: 9334.59,
  },
];

export default function SolicitacaoVerbaList() {
  const navigate = useNavigate();
  const [selectedRow, setSelectedRow] = React.useState<SolicitacaoVerba | null>(null);

  const handleIncluir = () => {
    navigate('/verbas/solicitacao/incluir');
  };

  const handleAlterar = () => {
    if (selectedRow) {
      navigate(`/verbas/solicitacao/alterar/${selectedRow.id}`);
    }
  };

  const handleVisualizar = () => {
    if (selectedRow) {
      navigate(`/verbas/solicitacao/visualizar/${selectedRow.id}`);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header title="Verbas Por Cliente" breadcrumb="TOTVS | Faturamento" />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            SOLICITACAO DE VERBA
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


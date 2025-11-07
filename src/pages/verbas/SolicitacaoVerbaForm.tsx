import React from 'react';
import { Box, Container, Typography, Paper, TextField, MenuItem, Stack } from '@mui/material';
import Header from '../../components/layout/Header';
import { FormActionButtons } from '../../components/common/FormActionButtons';
import { SolicitacaoVerbaForm as SolicitacaoForm } from '../../types/verbas';
import { useForm, Controller } from 'react-hook-form';

export default function SolicitacaoVerbaForm() {
  const { control, handleSubmit } = useForm<SolicitacaoForm>({
    defaultValues: {
      nomeCliente: '',
      centroCusto: '',
      motivo: '',
      mecanicasAcao: '',
      valor: undefined,
      segundaUnidadeMedida: '',
      descontoPorItem: undefined,
      tipoVerba: '',
    },
  });

  const onSubmit = (data: SolicitacaoForm) => {
    console.log('Form data:', data);
    // Aqui será feita a integração com o backend
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header title="Verbas Por Cliente" breadcrumb="TOTVS | Faturamento" />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Solicitacao de Verba - INCLUIR
          </Typography>
          <FormActionButtons
            onConfirmar={handleSubmit(onSubmit)}
            onSalvarCriarNovo={() => {
              handleSubmit(onSubmit)();
              // Recarregar formulário
            }}
            closeRoute="/verbas/solicitacao"
          />
        </Box>

        <Paper elevation={0} sx={{ p: 3 }}>
          <Stack spacing={3}>
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                Cliente Por Centro de Custo
              </Typography>
            </Box>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="nomeCliente"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="NOME CLIENTE"
                    placeholder="NOME CLIENTE"
                    size="small"
                  />
                )}
              />

              <Controller
                name="centroCusto"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Centro de Custo"
                    placeholder="CENTRO CUSTO"
                    size="small"
                  />
                )}
              />

              <Controller
                name="motivo"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="MOTIVO"
                    placeholder="MOTIVO"
                    size="small"
                  />
                )}
              />
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="mecanicasAcao"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="MECANICAS DA ACAO"
                    placeholder="MECANICAS"
                    size="small"
                  />
                )}
              />

              <Controller
                name="valor"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="VALOR"
                    placeholder="VALOR"
                    type="number"
                    size="small"
                    value={field.value || ''}
                    onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                  />
                )}
              />

              <Controller
                name="segundaUnidadeMedida"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Segunda Unidade de Medida"
                    placeholder="UNIDADE DE MEDIDA"
                    size="small"
                  />
                )}
              />
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="descontoPorItem"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Desconto por ITEM"
                    placeholder="DESCONTO POR ITEM"
                    type="number"
                    size="small"
                    value={field.value || ''}
                    onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                  />
                )}
              />

              <Controller
                name="tipoVerba"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    select
                    label="TIPOS"
                    placeholder="TIPO VERBA"
                    size="small"
                  >
                    <MenuItem value="">Selecione...</MenuItem>
                    <MenuItem value="BONIFICACAO">Bonificação</MenuItem>
                    <MenuItem value="DESCONTO">Desconto</MenuItem>
                    <MenuItem value="OUTRO">Outro</MenuItem>
                  </TextField>
                )}
              />
            </Stack>
          </Stack>

          <Box sx={{ mt: 4 }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
              Valores mensais deste cliente por tipo de verba
            </Typography>
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Stack spacing={2}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      MES DA VERBA
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      VALOR DA VER
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      SALDO DISPON
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      OBSERVACOES
                    </Typography>
                  </Box>
                </Stack>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Nenhum registro encontrado
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}


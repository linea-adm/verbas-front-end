import React from 'react';
import { Box, Container, Typography, Paper, TextField, MenuItem, Stack } from '@mui/material';
import Header from '../../components/layout/Header';
import { FormActionButtons } from '../../components/common/FormActionButtons';
import { VerbaForm } from '../../types/verbas';
import { useForm, Controller } from 'react-hook-form';

export default function VerbasForm() {
  const { control, handleSubmit } = useForm<VerbaForm>({
    defaultValues: {
      ccVerba: '',
      nomeCC: '',
      tipoVerba: '',
      saldo: undefined,
      mesDaVerba: '',
    },
  });

  const onSubmit = (data: VerbaForm) => {
    console.log('Form data:', data);
    // Aqui será feita a integração com o backend
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header title="Verbas Por Cliente" breadcrumb="TOTVS | Faturamento" />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Verbas - INCLUIR
          </Typography>
          <FormActionButtons
            onConfirmar={handleSubmit(onSubmit)}
            onSalvarCriarNovo={() => {
              handleSubmit(onSubmit)();
              // Recarregar formulário
            }}
            closeRoute="/verbas"
          />
        </Box>

        <Paper elevation={0} sx={{ p: 3 }}>
          <Stack spacing={3}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="ccVerba"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="CC. VERBA"
                    placeholder="CC. VERBA"
                    size="small"
                  />
                )}
              />

              <Controller
                name="nomeCC"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="NOME CC*"
                    placeholder="NOME CC"
                    required
                    size="small"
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
                    label="TIPO VERBA*"
                    placeholder="TIPO VERBA"
                    required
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

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="saldo"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="SALDO"
                    placeholder="SALDO"
                    type="number"
                    size="small"
                    value={field.value || ''}
                    onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                  />
                )}
              />

              <Controller
                name="mesDaVerba"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="MES DA VERBA*"
                    placeholder="MES"
                    required
                    size="small"
                  />
                )}
              />
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}

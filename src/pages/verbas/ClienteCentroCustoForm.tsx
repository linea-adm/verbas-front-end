import React from 'react';
import { Box, Container, Typography, Paper, TextField, MenuItem, Stack } from '@mui/material';
import Header from '../../components/layout/Header';
import { FormActionButtons } from '../../components/common/FormActionButtons';
import { ClienteCentroCusto, ValoresMensais } from '../../types/verbas';
import { useForm, Controller } from 'react-hook-form';

export default function ClienteCentroCustoForm() {
  const { control, handleSubmit } = useForm<ClienteCentroCusto>({
    defaultValues: {
      ccCliente: '',
      nomeCliente: '',
      limitePorPeriodo: '',
      acaoArker: '',
      diviArker: '',
      statusRet: '',
      anoDaLiber: undefined,
      tipoVerba: '',
      saldo: undefined,
      dataInicio: '',
      dtFinal: '',
      vlrEmp: undefined,
      codDivisao: '',
      codCliente: '',
      totalLib: undefined,
      acordoArker: '',
      regionalCli: '',
      grupoVerba: '',
      verbasPorCliente: '',
      dtPagAgen: '',
      dtPgConf: '',
    },
  });

  const [valoresMensais] = React.useState<ValoresMensais[]>([
    { mesDaVerba: '01', valorDaVer: 0, saldoDispon: 0 },
  ]);

  const onSubmit = (data: ClienteCentroCusto) => {
    console.log('Form data:', data);
    // Aqui será feita a integração com o backend
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Header title="Verbas Por Cliente" breadcrumb="TOTVS | Faturamento" />
      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Cliente Por Centro de Custo - INCLUIR
          </Typography>
          <FormActionButtons
            onConfirmar={handleSubmit(onSubmit)}
            onSalvarCriarNovo={() => {
              handleSubmit(onSubmit)();
              // Recarregar formulário
            }}
            closeRoute="/verbas/valores-disponiveis"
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
                name="ccCliente"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="CC CLIENTE *"
                    placeholder="CC. CLIENTE"
                    required
                    size="small"
                  />
                )}
              />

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
                name="limitePorPeriodo"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="LIMITE POR PERIODO"
                    placeholder="LIMITE POR PERIODO"
                    size="small"
                  />
                )}
              />
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="acaoArker"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Acao Arker"
                    placeholder="ACAO ARKER"
                    size="small"
                  />
                )}
              />

              <Controller
                name="diviArker"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Divi. Arker"
                    placeholder="DIVISAO ARKER"
                    size="small"
                  />
                )}
              />

              <Controller
                name="statusRet"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Status Ret."
                    placeholder="STAUTS"
                    size="small"
                  />
                )}
              />
            </Stack>

            <Box>
              <Typography variant="subtitle2" sx={{ mb: 2, mt: 2, fontWeight: 600 }}>
                Detalhes da Verba
              </Typography>
            </Box>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="anoDaLiber"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="ANO DA LIBER*"
                    placeholder="ANO"
                    required
                    type="number"
                    size="small"
                    value={field.value || ''}
                    onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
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
                    label="TIPO VERBA"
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
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="dataInicio"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Data Inicio"
                    placeholder="INICIO"
                    type="date"
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                )}
              />

              <Controller
                name="dtFinal"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Dt Final"
                    placeholder="FINAL"
                    type="date"
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                )}
              />

              <Controller
                name="vlrEmp"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="VLR. EMP."
                    placeholder="EMPENHADO"
                    type="number"
                    size="small"
                    value={field.value || ''}
                    onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                  />
                )}
              />
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="codDivisao"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Cod. Divisao"
                    placeholder="COD"
                    size="small"
                  />
                )}
              />

              <Controller
                name="codCliente"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="COD CLIENTE *"
                    placeholder="COD CLIENTE"
                    required
                    size="small"
                  />
                )}
              />

              <Controller
                name="totalLib"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="TOTAL LIB"
                    placeholder="TOTAL"
                    type="number"
                    size="small"
                    value={field.value || ''}
                    onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                  />
                )}
              />
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="acordoArker"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="ACORDO ARKER"
                    placeholder="ARKER"
                    size="small"
                  />
                )}
              />

              <Controller
                name="regionalCli"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Regional Cli"
                    placeholder="REGIONAL"
                    size="small"
                  />
                )}
              />

              <Controller
                name="grupoVerba"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Grupo Verba"
                    placeholder="GRUPO VERBA"
                    size="small"
                  />
                )}
              />
            </Stack>

            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
              <Controller
                name="verbasPorCliente"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Verbas por Cliente"
                    placeholder="VERBA CLIENTE"
                    size="small"
                  />
                )}
              />

              <Controller
                name="dtPagAgen"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Dt Pag. Agen"
                    placeholder="DT PAGAMENTO"
                    type="date"
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
                )}
              />

              <Controller
                name="dtPgConf"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Dt. Pg. Conf"
                    placeholder="DATA PG"
                    type="date"
                    size="small"
                    InputLabelProps={{ shrink: true }}
                  />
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
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      MES DA VERBA
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      VALOR DA VER
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      SALDO DISPON
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      OBSERVACOES
                    </Typography>
                  </Box>
                </Stack>
                {valoresMensais.map((item, index) => (
                  <Stack key={index} direction={{ xs: 'column', md: 'row' }} spacing={2}>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2">{item.mesDaVerba}</Typography>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2">
                        {item.valorDaVer.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </Typography>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2">
                        {item.saldoDispon.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </Typography>
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2">{item.observacoes || ''}</Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}


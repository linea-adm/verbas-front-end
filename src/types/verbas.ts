export interface SolicitacaoVerba {
  id: number;
  anoValidade: number;
  ccVerba: string;
  nomeCliente: string;
  tipoVerba?: string;
  saldo: number;
  motivo?: string;
  segundaUnidadeMedida?: string;
  descontoPorItem?: number;
  vlrEmp?: number;
}

export interface ValoresDisponiveisCliente {
  id: number;
  ccCliente?: string;
  anoDaLiber: number;
  tipoVerba: string;
  codCliente: string;
  nomeCliente: string;
  saldo: number;
  totalLib: number;
  acordoArker?: number;
  ordemArker?: string;
  vlrEmp?: number;
  grupoVerba?: string;
}

export interface AutomacaoVerbas {
  id: number;
  anoValidade: number;
  ccVerba: string;
  nomeCC: string;
  tipoVerba?: string;
  saldo: number;
  totalLib: number;
  acordoArker?: number;
  ordemArker?: string;
  vlrEmp?: number;
  grupoVerba?: string;
}

export interface ClienteCentroCusto {
  ccCliente?: string;
  nomeCliente?: string;
  limitePorPeriodo?: string;
  acaoArker?: string;
  diviArker?: string;
  statusRet?: string;
  anoDaLiber?: number;
  tipoVerba?: string;
  saldo?: number;
  dataInicio?: string;
  dtFinal?: string;
  vlrEmp?: number;
  codDivisao?: string;
  codCliente?: string;
  totalLib?: number;
  acordoArker?: string;
  regionalCli?: string;
  grupoVerba?: string;
  verbasPorCliente?: string;
  dtPagAgen?: string;
  dtPgConf?: string;
}

export interface VerbaForm {
  ccVerba?: string;
  nomeCC?: string;
  tipoVerba?: string;
  saldo?: number;
  mesDaVerba?: string;
}

export interface SolicitacaoVerbaForm {
  nomeCliente?: string;
  centroCusto?: string;
  motivo?: string;
  mecanicasAcao?: string;
  valor?: number;
  segundaUnidadeMedida?: string;
  descontoPorItem?: number;
  tipoVerba?: string;
}

export interface ValoresMensais {
  mesDaVerba: string;
  valorDaVer: number;
  saldoDispon: number;
  observacoes?: string;
}


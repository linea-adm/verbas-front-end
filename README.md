# Sistema de Gestão de Verbas

Sistema web moderno para gestão de verbas desenvolvido em React com TypeScript e Material-UI. Este projeto oferece uma interface intuitiva para gerenciar solicitações de verbas, verbas por cliente e verbas por centro de custo.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Funcionalidades](#funcionalidades)
- [Rotas da Aplicação](#rotas-da-aplicação)
- [Componentes Principais](#componentes-principais)
- [Integração com Backend](#integração-com-backend)
- [Desenvolvimento](#desenvolvimento)

## 🎯 Sobre o Projeto

O Sistema de Gestão de Verbas é uma aplicação web desenvolvida para gerenciar solicitações e controle de verbas dentro de um ambiente empresarial. O sistema permite:

- Gerenciar solicitações de verbas
- Visualizar verbas disponíveis por cliente
- Gerenciar verbas por centro de custo
- Automação de processos relacionados a verbas

## 🛠 Tecnologias Utilizadas

- **React 19.2.0** - Biblioteca JavaScript para construção de interfaces
- **TypeScript 4.9.5** - Superset do JavaScript com tipagem estática
- **Material-UI (MUI) 7.3.4** - Biblioteca de componentes React
- **React Router DOM 7.9.4** - Roteamento para aplicações React
- **React Hook Form 7.65.0** - Gerenciamento de formulários
- **Axios 1.13.0** - Cliente HTTP para requisições à API
- **@mui/x-data-grid 8.15.0** - Componente de tabela de dados avançado
- **React Query 5.90.5** - Gerenciamento de estado servidor (pronto para uso)
- **Yup 1.7.1** - Validação de esquemas (disponível)

## 📁 Estrutura do Projeto

```
verbas-frontend/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── ActionButtons.tsx          # Botões de ação para listagens
│   │   │   └── FormActionButtons.tsx      # Botões de ação para formulários
│   │   └── layout/
│   │       └── Header.tsx                 # Componente de cabeçalho
│   ├── pages/
│   │   ├── Home.tsx                       # Página inicial
│   │   └── verbas/
│   │       ├── SolicitacaoVerbaList.tsx   # Listagem de solicitações
│   │       ├── SolicitacaoVerbaForm.tsx   # Formulário de solicitação
│   │       ├── ValoresDisponiveisList.tsx # Listagem valores por cliente
│   │       ├── AutomacaoVerbasList.tsx    # Listagem automação
│   │       ├── VerbasForm.tsx             # Formulário de verbas
│   │       └── ClienteCentroCustoForm.tsx # Formulário cliente/CC
│   ├── types/
│   │   └── verbas.ts                      # Definições de tipos TypeScript
│   ├── theme/
│   │   └── index.ts                       # Configuração do tema MUI
│   ├── App.tsx                            # Componente principal e rotas
│   └── index.tsx                          # Ponto de entrada da aplicação
├── package.json
└── README.md
```

## 🚀 Instalação

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Passos para Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd verbas-frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm start
```

4. Acesse a aplicação em `http://localhost:3000`

## 📜 Scripts Disponíveis

### `npm start`
Inicia o servidor de desenvolvimento. A aplicação será aberta em `http://localhost:3000` e recarregará automaticamente quando você fizer alterações no código.

### `npm run build`
Cria uma versão otimizada para produção na pasta `build`. Esta versão está pronta para ser deployada.

### `npm test`
Executa os testes da aplicação em modo interativo.

### `npm run eject`
**⚠️ Aviso:** Esta é uma operação irreversível. Remove a dependência do Create React App e expõe todas as configurações.

## ✨ Funcionalidades

### 🏠 Página Inicial
- Interface moderna com cards de navegação
- Acesso rápido às principais funcionalidades
- Design responsivo

### 📝 Solicitação de Verbas
- Listagem de solicitações com DataGrid
- Formulário para criação/edição
- Filtros e busca
- Paginação e ordenação

### 👥 Verbas por Cliente
- Visualização de verbas disponíveis por cliente
- Informações detalhadas de saldo e valores
- Gerenciamento de acordos e ordens

### 🏢 Solicitação por Centro de Custo
- Gerenciamento de verbas por centro de custo
- Formulário completo com todos os campos necessários
- Tabela de valores mensais

### ⚙️ Automação de Verbas
- Listagem de automações configuradas
- Visualização de configurações por tipo de verba

## 🗺 Rotas da Aplicação

| Rota | Descrição | Componente |
|------|-----------|------------|
| `/` | Página inicial | `Home` |
| `/verbas/solicitacao` | Listagem de solicitações | `SolicitacaoVerbaList` |
| `/verbas/solicitacao/incluir` | Formulário de nova solicitação | `SolicitacaoVerbaForm` |
| `/verbas/solicitacao/alterar/:id` | Editar solicitação | `SolicitacaoVerbaForm` |
| `/verbas/solicitacao/visualizar/:id` | Visualizar solicitação | `SolicitacaoVerbaForm` |
| `/verbas/valores-disponiveis` | Listagem valores por cliente | `ValoresDisponiveisList` |
| `/verbas/automacao` | Listagem de automações | `AutomacaoVerbasList` |
| `/verbas/cliente-centro-custo/incluir` | Formulário cliente/CC | `ClienteCentroCustoForm` |
| `/verbas/cliente-centro-custo/alterar/:id` | Editar cliente/CC | `ClienteCentroCustoForm` |
| `/verbas/cliente-centro-custo/visualizar/:id` | Visualizar cliente/CC | `ClienteCentroCustoForm` |

## 🧩 Componentes Principais

### Header
Componente de cabeçalho reutilizável que exibe o título do sistema e breadcrumb.

### ActionButtons
Componentes de botões de ação padronizados:
- **ListActionButtons**: Botões para ações em listagens (Incluir, Alterar, Visualizar, Outras Ações)
- **FormActionButtons**: Botões para ações em formulários (Confirmar, Salvar e Criar Novo, Fechar, Outras Ações)

### DataGrid
Tabelas de dados avançadas com:
- Paginação
- Ordenação
- Seleção de linhas
- Formatação de valores
- Filtros

## 🔌 Integração com Backend

O projeto está preparado para integração com backend. Os pontos de integração são:

### Formulários
Todos os formulários usam `react-hook-form` e têm handlers `onSubmit` prontos para receber chamadas de API:

```typescript
const onSubmit = (data: FormData) => {
  // Substituir console.log por chamada de API
  // Exemplo: api.post('/verbas/solicitacao', data)
  console.log('Form data:', data);
};
```

### Listagens
As listagens atualmente usam dados mockados. Para integrar com a API:

1. Substitua os arrays `mockRows` por chamadas à API
2. Use React Query (já incluído) para gerenciar estado do servidor
3. Exemplo:

```typescript
import { useQuery } from '@tanstack/react-query';

const { data, isLoading } = useQuery({
  queryKey: ['solicitacoes'],
  queryFn: () => api.get('/verbas/solicitacao').then(res => res.data)
});
```

### Tipos TypeScript
Os tipos estão definidos em `src/types/verbas.ts` e podem ser estendidos conforme necessário para corresponder às respostas da API.

## 🎨 Tema e Estilização

O projeto usa Material-UI com um tema customizado:

- **Cores principais**: Azul (#1976d2) para ações primárias
- **Fonte**: Inter (com fallback para Roboto)
- **Sombras**: Sombras suaves para elevação
- **Bordas**: Border-radius de 8px e 12px

O tema pode ser customizado em `src/theme/index.ts`.

## 🧪 Desenvolvimento

### Estrutura de Dados

Os tipos principais estão definidos em `src/types/verbas.ts`:

- `SolicitacaoVerba`
- `ValoresDisponiveisCliente`
- `AutomacaoVerbas`
- `ClienteCentroCusto`
- `VerbaForm`
- `SolicitacaoVerbaForm`
- `ValoresMensais`

### Validação de Formulários

O projeto está preparado para usar Yup para validação. Exemplo de validação:

```typescript
import * as yup from 'yup';

const schema = yup.object({
  nomeCliente: yup.string().required('Nome do cliente é obrigatório'),
  valor: yup.number().min(0, 'Valor deve ser positivo').required(),
});
```

### Estado e Gerenciamento

- **React Hook Form**: Para gerenciamento de formulários
- **React Query**: Para gerenciamento de estado servidor (pronto para uso)
- **React Router**: Para navegação

## 📝 Notas Importantes

- O projeto usa dados mockados para desenvolvimento
- Todos os formulários estão prontos para integração com API
- A validação de formulários pode ser adicionada usando Yup
- O projeto está configurado para produção

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é privado e de propriedade da empresa.

## 👥 Autores

- **Equipe de Desenvolvimento** - Desenvolvimento inicial

## 📞 Suporte

Para suporte, entre em contato com a equipe de desenvolvimento.

---

**Versão**: 0.1.0  
**Última atualização**: 2024

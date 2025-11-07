import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import SolicitacaoVerbaList from './pages/verbas/SolicitacaoVerbaList';
import SolicitacaoVerbaForm from './pages/verbas/SolicitacaoVerbaForm';
import ValoresDisponiveisList from './pages/verbas/ValoresDisponiveisList';
import AutomacaoVerbasList from './pages/verbas/AutomacaoVerbasList';
import VerbasForm from './pages/verbas/VerbasForm';
import ClienteCentroCustoForm from './pages/verbas/ClienteCentroCustoForm';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Listagens */}
        <Route path="/verbas/solicitacao" element={<SolicitacaoVerbaList />} />
        <Route path="/verbas/valores-disponiveis" element={<ValoresDisponiveisList />} />
        <Route path="/verbas/automacao" element={<AutomacaoVerbasList />} />
        
        {/* Formulários - Solicitação de Verba */}
        <Route path="/verbas/solicitacao/incluir" element={<SolicitacaoVerbaForm />} />
        <Route path="/verbas/solicitacao/alterar/:id" element={<SolicitacaoVerbaForm />} />
        <Route path="/verbas/solicitacao/visualizar/:id" element={<SolicitacaoVerbaForm />} />
        
        {/* Formulários - Verbas */}
        <Route path="/verbas/incluir" element={<VerbasForm />} />
        <Route path="/verbas/alterar/:id" element={<VerbasForm />} />
        
        {/* Formulários - Cliente Por Centro de Custo */}
        <Route path="/verbas/cliente-centro-custo/incluir" element={<ClienteCentroCustoForm />} />
        <Route path="/verbas/cliente-centro-custo/alterar/:id" element={<ClienteCentroCustoForm />} />
        <Route path="/verbas/cliente-centro-custo/visualizar/:id" element={<ClienteCentroCustoForm />} />
        
        {/* Rota antiga - redireciona */}
        <Route path="/verbas" element={<Navigate to="/" replace />} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

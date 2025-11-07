import React from 'react';
import { Stack, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SaveIcon from '@mui/icons-material/Save';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';

interface FormActionButtonsProps {
  onConfirmar?: () => void;
  onSalvarCriarNovo?: () => void;
  onFechar?: () => void;
  onOutrasAcoes?: () => void;
  closeRoute?: string;
}

export function FormActionButtons({
  onConfirmar,
  onSalvarCriarNovo,
  onFechar,
  onOutrasAcoes,
  closeRoute,
}: FormActionButtonsProps) {
  const navigate = useNavigate();

  const handleFechar = () => {
    if (onFechar) {
      onFechar();
    } else if (closeRoute) {
      navigate(closeRoute);
    } else {
      navigate(-1);
    }
  };

  return (
    <Stack direction="row" spacing={1} justifyContent="flex-end">
      <Button
        variant="outlined"
        startIcon={<MoreVertIcon />}
        onClick={onOutrasAcoes}
      >
        Outras Ações
      </Button>
      <Button
        variant="outlined"
        startIcon={<CloseIcon />}
        onClick={handleFechar}
      >
        Fechar
      </Button>
      <Button
        variant="outlined"
        startIcon={<SaveIcon />}
        onClick={onSalvarCriarNovo}
      >
        Salvar e Criar Novo
      </Button>
      <Button
        variant="contained"
        startIcon={<CheckCircleIcon />}
        onClick={onConfirmar}
        sx={{
          minWidth: 140,
        }}
      >
        Confirmar
      </Button>
    </Stack>
  );
}


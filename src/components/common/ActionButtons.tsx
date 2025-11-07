import React from 'react';
import { Stack, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import MoreVertIcon from '@mui/icons-material/MoreVert';

interface ActionButtonsProps {
  onIncluir?: () => void;
  onAlterar?: () => void;
  onVisualizar?: () => void;
  onOutrasAcoes?: () => void;
  disabled?: {
    incluir?: boolean;
    alterar?: boolean;
    visualizar?: boolean;
    outrasAcoes?: boolean;
  };
}

export function ListActionButtons({
  onIncluir,
  onAlterar,
  onVisualizar,
  onOutrasAcoes,
  disabled = {},
}: ActionButtonsProps) {
  return (
    <Stack direction="row" spacing={1}>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onIncluir}
        disabled={disabled.incluir}
        sx={{
          minWidth: 120,
        }}
      >
        Incluir
      </Button>
      <Button
        variant="outlined"
        startIcon={<EditIcon />}
        onClick={onAlterar}
        disabled={disabled.alterar}
        sx={{
          minWidth: 120,
        }}
      >
        Alterar
      </Button>
      <Button
        variant="outlined"
        startIcon={<VisibilityIcon />}
        onClick={onVisualizar}
        disabled={disabled.visualizar}
        sx={{
          minWidth: 120,
        }}
      >
        Visualizar
      </Button>
      <Button
        variant="outlined"
        startIcon={<MoreVertIcon />}
        onClick={onOutrasAcoes}
        disabled={disabled.outrasAcoes}
        sx={{
          minWidth: 140,
        }}
      >
        Outras Ações
      </Button>
    </Stack>
  );
}


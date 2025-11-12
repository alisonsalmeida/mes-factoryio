import { SystemState } from './types'; // Importando o novo enum
import './styles.css';

interface StatusPanelProps {
  status: SystemState;
  message: string;
  isError: boolean;
}

// Mapeia o enum para texto legível
const statusTextMap = {
  [SystemState.IDLE]: 'Ocioso',
  [SystemState.PRODUCING]: 'Produzindo',
  [SystemState.RETRIEVING]: 'Retirando do Estoque',
};

export function StatusPanel({ status, message, isError }: StatusPanelProps) {
  
  // Define a classe CSS para o status (ex: "status-idle")
  const statusClass = `status-text status-${status}`;
  
  // Define a classe CSS para a mensagem (ex: "is-error")
  const messageClass = `system-message ${isError ? 'is-error' : 'is-success'}`;

  return (
    <div className="status-panel">
      <h3>Status do Sistema</h3>
      
      {/* --- 1. Indicador de Status Atual --- */}
      <div className="status-display">
        <label>Status Atual:</label>
        <span className={statusClass}>
          {statusTextMap[status]}
        </span>
      </div>

      {/* --- 2. Log de Mensagens --- */}
      <div className="message-log">
        <label>Mensagem do Sistema:</label>
        <div className={messageClass}>
          {message || 'Aguardando comandos...'}
        </div>
      </div>
    </div>
  );
}
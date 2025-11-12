import { useState } from 'react'
import { ControlPanel } from './components/ControlPanel'
import { StoragePanel } from './components/StoragePanel'
import { ProductColor } from './components/StoragePanel/types'
import { SystemState } from './components/StatusPanel/types'
import { StatusPanel } from './components/StatusPanel'
import './App.css'
import './index.css'
import { StockRetrievalPanel } from './components/StockRetrievalPanel'


const mockStorage = new Array(54).fill(null);
mockStorage[0] = ProductColor.VERDE;
mockStorage[1] = ProductColor.AZUL;
mockStorage[5] = ProductColor.CINZA;
mockStorage[10] = ProductColor.AZUL;
mockStorage[11] = ProductColor.VERDE;
mockStorage[12] = ProductColor.VERDE;
mockStorage[50] = ProductColor.AZUL;

function App() {
  const [status, setStatus] = useState<SystemState>(SystemState.IDLE);
  const [message, setMessage] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);

  // --- Funções de Simulação ---
  const simulateProduction = () => {
    setStatus(SystemState.PRODUCING);
    setMessage('Iniciando produção de item AZUL...');
    setIsError(false);
  };

  const simulateSuccess = () => {
    setStatus(SystemState.IDLE);
    setMessage('Item AZUL armazenado na Posição 11.');
    setIsError(false);
  };

  const simulateError = () => {
    setStatus(SystemState.IDLE);
    setMessage('ERRO: Posição 40 já está vazia.');
    setIsError(true);
  };

  return (
    <>
      <div className="simulation-controls">
        <button onClick={simulateProduction}>Simular Produção</button>
        <button onClick={simulateSuccess}>Simular Sucesso</button>
        <button onClick={simulateError}>Simular Erro</button>
      </div>
      <div className="app-root">
        <ControlPanel />
        <StoragePanel storage={mockStorage} />
        <StatusPanel status={status} message={message} isError={isError} />
      </div>
    </>
  )
}

export default App;

// src/components/StockRetrievalPanel.tsx
import React, { useState } from 'react';
import './styles.css';


export function StockRetrievalPanel() {
  // Estado para controlar o input de posição
  const [position, setPosition] = useState<number | ''>(1);

  // Função "placeholder" que você irá implementar
  const handleRetrievalSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Impede o recarregamento da página
    
    //
    // SUA LÓGICA DE BACKEND AQUI
    //
    console.log('RETIRAR DO ESTOQUE:');
    console.log('Posição:', position);
    // Ex: await api.retrieveFromStock(position);

    // Opcional: Limpar o campo após o envio
    setPosition(1); 
  };

  return (
    <div className="stock-retrieval-panel">
      {/* O formulário agrupa a ação */}
      <form onSubmit={handleRetrievalSubmit} className="action-form">
        <h3>Gerenciar Estoque</h3>
        
        <div className="form-group">
          <label htmlFor="position-input">Posição a Retirar:</label>
          <input
            id="position-input"
            type="number"
            min="1"
            max="54" // Limite do seu armazém
            value={position}
            // Lógica para permitir limpar o campo (valor '') ou atualizar o número
            onChange={(e) => setPosition(e.target.value === '' ? '' : parseInt(e.target.value))}
            className="position-input"
            required // Garante que o campo não seja enviado vazio
          />
        </div>

        <button type="submit" className="btn-secondary">
          Retirar do Estoque
        </button>
      </form>
    </div>
  );
}
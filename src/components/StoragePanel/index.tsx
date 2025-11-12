import { ProductColor } from "./types";
import "./styles.css";
import { useState } from "react";

interface StoragePanelProps {
  // O componente recebe o array de 54 posições como uma prop
  storage: ProductColor[]; 
}

export function StoragePanel({ storage }: StoragePanelProps) {
  
  // Calcula a ocupação com base no array recebido
  const occupation = storage.filter(slot => slot !== null).length;
  const totalSlots = storage.length; // 54
  const [position, setPosition] = useState<number>(1);

    const handleRetrievalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    //
    // SUA LÓGICA DE BACKEND AQUI
    //
    console.log('RETIRAR DO ESTOQUE:');
    console.log('Posição:', position);
    // Ex: await api.retrieveFromStock(position);
  };

  return (
    <div className="storage-panel">
      
      {/* --- 1. Cabeçalho e Status --- */}
      <h3>Visualização do Estoque</h3>
      <div className="status-summary">
        <label>Ocupação:</label>
        <span className="occupation-text">
          {occupation} / {totalSlots}
        </span>
      </div>

      {/* --- 2. Grid do Armazém (9x6) --- */}
      <div className="storage-grid">
        {storage.map((slot, index) => {
          const position = index + 1;
          
          // Define a classe CSS com base no conteúdo do slot
          // Ex: 'storage-slot slot-verde' ou 'storage-slot slot-empty'
          const slotType = slot || 'empty'; 
          const slotClasses = `storage-slot slot-${slotType}`;

          return (
            <div 
              key={position} 
              className={slotClasses}
              // O 'title' mostra o status ao passar o mouse
              title={`Posição ${position}: ${slot || 'Vazio'}`}
            >
              {position}
            </div>
          );
        })}
      </div>
      <hr className="divider" />

      {/* --- Formulário 2: Gerenciar Estoque --- */}
      <form onSubmit={handleRetrievalSubmit} className="action-form">
        <h3>Gerenciar Estoque</h3>
        
        <div className="form-group">
          <label htmlFor="position-input">Retirar da Posição:</label>
          <input
            id="position-input"
            type="number"
            min="1"
            max="54" // Assumindo o limite do seu armazém
            value={position}
            onChange={(e) => setPosition(e.target.value === '' ? '' : parseInt(e.target.value))}
            className="position-input"
          />
        </div>

        <button type="submit" className="btn-secondary">
          Retirar do Estoque
        </button>
      </form>
    </div>
  );
}
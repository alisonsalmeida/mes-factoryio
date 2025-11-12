// src/components/ControlPanel.tsx
import React, { useState } from 'react';
import './styles.css';

// Um 'enum' para as cores, para evitar erros de digitação
enum ProductColor {
  VERDE = 'verde',
  AZUL = 'azul',
  CINZA = 'cinza',
}

// Um 'enum' para os destinos
enum Destination {
  STORE = 'store',
  RETRIEVE_NOW = 'retrieve_now',
}

export function ControlPanel() {
  // --- Estados para o formulário de Novo Pedido ---
  const [color, setColor] = useState<ProductColor>(ProductColor.VERDE);
  const [destination, setDestination] = useState<Destination>(Destination.STORE);
  // --- Funções "placeholder" que você irá implementar ---

  const handleProductionSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Impede o recarregamento da página
    //
    // SUA LÓGICA DE BACKEND AQUI
    //
    console.log('NOVO PEDIDO:');
    console.log('Cor:', color);
    console.log('Destino:', destination);
    // Ex: await api.startProduction(color, destination);
  };

  return (
    <div className="control-panel">
      
      {/* --- Formulário 1: Novo Pedido --- */}
      <form onSubmit={handleProductionSubmit} className="action-form">
        <h3>Novo Pedido</h3>

        {/* --- Seleção de Cor --- */}
        <div className="form-group">
          <label>Cor do Produto:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="productColor"
                value={ProductColor.VERDE}
                checked={color === ProductColor.VERDE}
                onChange={() => setColor(ProductColor.VERDE)}
              />
              Verde
            </label>
            <label>
              <input
                type="radio"
                name="productColor"
                value={ProductColor.AZUL}
                checked={color === ProductColor.AZUL}
                onChange={() => setColor(ProductColor.AZUL)}
              />
              Azul
            </label>
            <label>
              <input
                type="radio"
                name="productColor"
                value={ProductColor.CINZA}
                checked={color === ProductColor.CINZA}
                onChange={() => setColor(ProductColor.CINZA)}
              />
              Cinza
            </label>
          </div>
        </div>

        {/* --- Seleção de Destino --- */}
        <div className="form-group">
          <label>Destino:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="destination"
                value={Destination.STORE}
                checked={destination === Destination.STORE}
                onChange={() => setDestination(Destination.STORE)}
              />
              Armazenar
            </label>
            <label>
              <input
                type="radio"
                name="destination"
                value={Destination.RETRIEVE_NOW}
                checked={destination === Destination.RETRIEVE_NOW}
                onChange={() => setDestination(Destination.RETRIEVE_NOW)}
              />
              Retirar Agora
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary">
          Iniciar Produção
        </button>
      </form>
    </div>
  );
}
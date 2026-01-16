import React from 'react';
import { useSelector } from 'react-redux';
import ContatoItem from './ContatoItem';
import styled from 'styled-components';

const Card = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  margin-bottom: 30px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 1.1rem;
`;

const ContatoLista = ({ onEditar }) => {
  const contatos = useSelector(state => state.contatos.lista);

  if (contatos.length === 0) {
    return (
      <Card>
        <EmptyState>
          📋 Nenhum contato cadastrado ainda. Adicione o primeiro!
        </EmptyState>
      </Card>
    );
  }

  return (
    <Card>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>
        Meus Contatos ({contatos.length})
      </h2>
      {contatos.map(contato => (
        <ContatoItem 
          key={contato.id} 
          contato={contato} 
          onEditar={onEditar}
        />
      ))}
    </Card>
  );
};

export default ContatoLista;
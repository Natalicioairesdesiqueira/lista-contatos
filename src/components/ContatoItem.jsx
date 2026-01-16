import React from 'react';
import { useDispatch } from 'react-redux';
import { removerContato } from '../store/contatosSlice';
import styled from 'styled-components';

const ContatoCard = styled.div`
  background: #f8f9fa;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 15px;
  border-left: 4px solid #667eea;
  transition: all 0.3s;

  &:hover {
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    transform: translateX(5px);
  }

  h3 {
    color: #333;
    margin-bottom: 10px;
    font-size: 1.3rem;
  }

  p {
    color: #666;
    margin: 5px 0;
    font-size: 0.95rem;

    strong {
      color: #333;
    }
  }
`;

const ButtonGroup = styled.div`
  margin-top: 15px;
  display: flex;
  gap: 10px;
`;

const Button = styled.button`
  background: ${props => props.variant === 'danger' ? '#e74c3c' : '#f39c12'};
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    opacity: 0.9;
  }

  &:active {
    transform: translateY(0);
  }
`;

const ContatoItem = ({ contato, onEditar }) => {
  const dispatch = useDispatch();

  const handleRemover = () => {
    if (window.confirm(`Deseja realmente remover ${contato.nome}?`)) {
      dispatch(removerContato(contato.id));
    }
  };

  return (
    <ContatoCard>
      <h3>{contato.nome}</h3>
      <p><strong>E-mail:</strong> {contato.email}</p>
      <p><strong>Telefone:</strong> {contato.telefone}</p>
      <ButtonGroup>
        <Button onClick={() => onEditar(contato)}>
          Editar
        </Button>
        <Button variant="danger" onClick={handleRemover}>
          Remover
        </Button>
      </ButtonGroup>
    </ContatoCard>
  );
};

export default ContatoItem;
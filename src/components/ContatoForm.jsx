import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { adicionarContato, editarContato } from '../store/contatosSlice';
import styled from 'styled-components';

const Card = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  margin-bottom: 30px;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;

  label {
    display: block;
    margin-bottom: 8px;
    color: #333;
    font-weight: 600;
    font-size: 0.9rem;
  }

  input {
    width: 100%;
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.3s;

    &:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
  }
`;

const Button = styled.button`
  background: ${props => props.variant === 'danger' ? '#e74c3c' : '#667eea'};
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  margin-right: 10px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    opacity: 0.9;
  }

  &:active {
    transform: translateY(0);
  }
`;

const ContatoForm = ({ contatoEditando, setContatoEditando }) => {
  const dispatch = useDispatch();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  useEffect(() => {
    if (contatoEditando) {
      setNome(contatoEditando.nome);
      setEmail(contatoEditando.email);
      setTelefone(contatoEditando.telefone);
    }
  }, [contatoEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !email || !telefone) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    if (contatoEditando) {
      dispatch(editarContato({
        id: contatoEditando.id,
        nome,
        email,
        telefone
      }));
      setContatoEditando(null);
    } else {
      dispatch(adicionarContato({ nome, email, telefone }));
    }

    setNome('');
    setEmail('');
    setTelefone('');
  };

  const handleCancelar = () => {
    setContatoEditando(null);
    setNome('');
    setEmail('');
    setTelefone('');
  };

  return (
    <Card>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>
        {contatoEditando ? 'Editar Contato' : 'Adicionar Novo Contato'}
      </h2>
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <label>Nome Completo</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite o nome completo"
          />
        </FormGroup>

        <FormGroup>
          <label>E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite o e-mail"
          />
        </FormGroup>

        <FormGroup>
          <label>Telefone</label>
          <input
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(00) 00000-0000"
          />
        </FormGroup>

        <div>
          <Button type="submit">
            {contatoEditando ? 'Salvar Alterações' : 'Adicionar Contato'}
          </Button>
          {contatoEditando && (
            <Button type="button" variant="danger" onClick={handleCancelar}>
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};

export default ContatoForm;
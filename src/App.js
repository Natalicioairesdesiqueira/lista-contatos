import React, { useState } from 'react';
import GlobalStyles from './styles/GlobalStyles';
import ContatoForm from './components/ContatoForm';
import ContatoLista from './components/ContatoLista';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Header = styled.header`
  text-align: center;
  color: white;
  margin-bottom: 30px;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 10px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
  }

  p {
    font-size: 1.1rem;
    opacity: 0.9;
  }
`;

function App() {
  const [contatoEditando, setContatoEditando] = useState(null);

  return (
    <>
      <GlobalStyles />
      <Container>
        <Header>
          <h1>📇 Lista de Contatos</h1>
          <p>Gerencie seus contatos de forma simples e eficiente</p>
        </Header>

        <ContatoForm 
          contatoEditando={contatoEditando}
          setContatoEditando={setContatoEditando}
        />

        <ContatoLista onEditar={setContatoEditando} />
      </Container>
    </>
  );
}

export default App;
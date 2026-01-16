import { createSlice } from "@reduxjs/toolkit";

const contatosSlice = createSlice({
  name: "contatos",
  initialState: {
    lista: [],
    nextId: 1,
  },
  reducers: {
    adicionarContato: (state, action) => {
      state.lista.push({
        id: state.nextId++,
        ...action.payload,
      });
    },
    removerContato: (state, action) => {
      state.lista = state.lista.filter(
        (contato) => contato.id !== action.payload,
      );
    },
    editarContato: (state, action) => {
      const index = state.lista.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.lista[index] = action.payload;
      }
    },
  },
});

export const { adicionarContato, removerContato, editarContato } =
  contatosSlice.actions;
export default contatosSlice.reducer;

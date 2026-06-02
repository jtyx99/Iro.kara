import { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const DEFAULT_COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f8fafc', '#ffffff', '#1e293b', '#e2e8f0'];

function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

function newPalette(name = 'Untitled Palette') {
  return { id: makeId(), name, colors: [...DEFAULT_COLORS] };
}

const initialState = {
  activePalette: newPalette(),
  selectedColorIndex: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_COLOR': {
      const colors = [...state.activePalette.colors];
      colors[action.index] = action.hex;
      return { ...state, activePalette: { ...state.activePalette, colors } };
    }
    case 'ADD_COLOR': {
      if (state.activePalette.colors.length >= 10) return state;
      const colors = [...state.activePalette.colors, '#a0a0a0'];
      return { ...state, activePalette: { ...state.activePalette, colors }, selectedColorIndex: colors.length - 1 };
    }
    case 'REMOVE_COLOR': {
      if (state.activePalette.colors.length <= 1) return state;
      const colors = state.activePalette.colors.filter((_, i) => i !== action.index);
      const selectedColorIndex =
        state.selectedColorIndex === action.index
          ? null
          : state.selectedColorIndex > action.index
          ? state.selectedColorIndex - 1
          : state.selectedColorIndex;
      return { ...state, activePalette: { ...state.activePalette, colors }, selectedColorIndex };
    }
    case 'SET_COLORS_BULK': {
      const colors = action.colors.slice(0, 10);
      return { ...state, activePalette: { ...state.activePalette, colors }, selectedColorIndex: null };
    }
    case 'RENAME_PALETTE': {
      return { ...state, activePalette: { ...state.activePalette, name: action.name } };
    }
    case 'SET_ACTIVE_PALETTE': {
      return { ...state, activePalette: { ...action.palette }, selectedColorIndex: null };
    }
    case 'SELECT_COLOR': {
      return { ...state, selectedColorIndex: action.index };
    }
    case 'DESELECT_COLOR': {
      return { ...state, selectedColorIndex: null };
    }
    default:
      return state;
  }
}

const PaletteContext = createContext(null);

export function PaletteProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [savedPalettes, setSavedPalettes] = useLocalStorage('colour-palette-saved', []);

  function savePalette() {
    const existing = savedPalettes.findIndex(p => p.id === state.activePalette.id);
    if (existing >= 0) {
      const updated = [...savedPalettes];
      updated[existing] = { ...state.activePalette };
      setSavedPalettes(updated);
    } else {
      setSavedPalettes([...savedPalettes, { ...state.activePalette }]);
    }
  }

  function deletePalette(id) {
    setSavedPalettes(savedPalettes.filter(p => p.id !== id));
  }

  function newEmptyPalette() {
    dispatch({ type: 'SET_ACTIVE_PALETTE', palette: newPalette() });
  }

  return (
    <PaletteContext.Provider value={{ state, dispatch, savedPalettes, savePalette, deletePalette, newEmptyPalette }}>
      {children}
    </PaletteContext.Provider>
  );
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error('usePalette must be used within PaletteProvider');
  return ctx;
}

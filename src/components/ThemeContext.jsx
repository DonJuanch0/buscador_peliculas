import React, { createContext, useState, useContext, useCallback } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [tema, setTema] = useState('claro');

  const toggleTema = useCallback(() => {
    setTema(prev => (prev === 'claro' ? 'oscuro' : 'claro'));
  }, []);

  return (
    <ThemeContext.Provider value={{ tema, toggleTema }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
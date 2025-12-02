import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const containerStyle = {
    backgroundColor: theme === "light" ? "#ffffff" : "#121212",
    color: theme === "light" ? "#000000" : "#ffffff",
    padding: "40px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)"
  };

  return (
    <div style={containerStyle}>
      <h1>🌗 Theme Switcher App</h1>
      <button onClick={toggleTheme} style={{ marginTop: "15px", padding: "10px 20px", cursor: "pointer" }}>
        Toggle Theme
      </button>
      <p style={{ marginTop: "15px" }}>Your Current Theme is: <strong>{theme}</strong></p>
    </div>
  );
};

export default ThemeSwitcher;

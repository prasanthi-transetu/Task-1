import React from "react";
import { ThemeProvider } from "./ThemeContext";
import ThemeSwitcher from "./ThemeSwitcher";

const Exercise1 = () => (
  <ThemeProvider>
    <ThemeSwitcher />
  </ThemeProvider>
);

export default Exercise1;

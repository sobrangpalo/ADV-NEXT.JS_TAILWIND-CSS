import { useTheme } from "./ThemeContext";
export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  return (
    <button onClick={toggle} className="px-3 py-1 border rounded">
      {theme==="dark"?"🌙 Dark":"☀️ Light"}
    </button>
  );
};
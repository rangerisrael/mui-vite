import { useState } from "react";
import "./App.css";
import theme from "./components/shared/themes";
import { ThemeProvider } from "@mui/material/styles";
import Button from "@mui/material/Button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <ThemeProvider theme={theme}>
      <Button
        variant="contained"
        onClick={() => setCount((count) => count + 1)}
      >
        Count: {count}
      </Button>
    </ThemeProvider>
  );
}

export default App;

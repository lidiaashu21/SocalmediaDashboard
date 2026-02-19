import { StrictMode, Profiler } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.jsx";
import { queryClient } from "./queryClient.js"; // import the client

const onRenderCallback = (id, phase, actualDuration) => {
  console.log(id, phase, actualDuration);
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Profiler id="App" onRender={onRenderCallback}>
          <App />
        </Profiler>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);

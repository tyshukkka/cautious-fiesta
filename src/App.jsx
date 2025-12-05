import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import { ThemeProvider } from "./context/ThemeContext";
import { store } from "./redux/store";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Menu from "./components/Menu";
import Content from "./components/Content";

function App() {
  const [selectedLab, setSelectedLab] = useState("lab2");

  return (
    <Provider store={store}>
      <ThemeProvider>
        <Router future={{
          v7_relativeSplatPath: true,
          v7_startTransition: true
        }}>
          <div
            className="App"
            style={{
              display: "flex",
              flexDirection: "column",
              minHeight: "100vh",
            }}
          >
            <Header />
            <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
              <Menu selected={selectedLab} onSelect={setSelectedLab} />
              <Content selected={selectedLab} />
            </div>
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
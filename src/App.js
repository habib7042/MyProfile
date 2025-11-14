import React from 'react'
import './App.css';
import { ThemeProvider } from "styled-components";
import { theme } from "./themes/theme";

//Component
import Navbar from './components/header/Navbar';
import MyCarousal from './components/carousal/MyCarousal';
import MyTitle from './components/title/Title';

function App() {
  return (
    <ThemeProvider theme={theme}>
    <div className ="app" style={{ position: "relative" }}>
    	<MyCarousal/>
      	<Navbar/>
      	<MyTitle/>
    </div>
    </ThemeProvider>
  );
}

export default App;

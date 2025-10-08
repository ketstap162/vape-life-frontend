import { useState, type JSX, useEffect} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './pages/Home';

import Social from "./pages/social";
import VapeTube from "./pages/vapetube";
import Brands from "./pages/brands";
import Devices from "./pages/devices";
import Market from "./pages/market";
import Mixology from "./pages/mixology";


const pages: { [key: string]: JSX.Element } = {
  Home: <Home />,
  Social: <Social />,
  VapeTube: <VapeTube />,
  Brands: <Brands />,
  Devices: <Devices />,
  Market: <Market />,
  Mixology: <Mixology />,
};


function App() {
  const [activePage, setActivePage] = useState<string>("Home");
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark((prev) => !prev);

  useEffect(() => {
    if (activePage === "Home") {
      document.title = "VapeLife";
    } else {
      document.title = activePage ? `VapeLife | ${activePage}` : "VapeLife";
    }
  }, [activePage]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
  }, [isDark]);

  return (
    <div>
      <Navbar 
        onSelect={setActivePage} 
        activePage={activePage} 
        toggleTheme={toggleTheme}
        isDark={isDark}
      />
      <main style={{ padding: "2rem" }}>
        {activePage ? pages[activePage] : <h1>Welcome to VapeLife</h1>}
      </main>
    </div>
  );
}

export default App

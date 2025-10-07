import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AboutUs from './pages/about-us';
import Home from './pages/home';

function App() {
  return (
    <BrowserRouter>
        <div className="App">
        </div>

        <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/about-us" element={<AboutUs />}></Route>
        </Routes>
    </BrowserRouter>
  );
}

export default App;

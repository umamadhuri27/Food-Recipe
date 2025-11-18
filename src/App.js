import './App.css';
import { Routes, Route } from 'react-router-dom';
import NavBar from './Components/NavBar';
import Home from './Pages/Home';
import Details from './Pages/Details';
import Fav from './Pages/Fav';

function App() {
  return (
    <div className="App">
      <div className="min-h-screen p-6 bg-white text-gray-600 text lg">
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fav" element={<Fav />} />
           <Route path="/recipe-item/:id" element={<Details />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

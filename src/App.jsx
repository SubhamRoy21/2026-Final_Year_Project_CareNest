
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import ClientLogin from './pages/ClientLogin';
import ClientHome from './pages/ClientHome';
import './App.css';
import './Dashboard.css';

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />
      <Route path="/signup" element={<Signup />} />
      <Route path="/client-login" element={<ClientLogin />} />
      <Route path="/client-home" element={<ClientHome />} />
    </Routes>
  );
}

export default App;

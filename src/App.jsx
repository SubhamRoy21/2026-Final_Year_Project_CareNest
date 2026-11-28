
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import ClientLogin from './pages/ClientLogin';
import ClientHome from './pages/ClientHome';
import ClientRequest from './pages/ClientRequest';
import MyRequests from './pages/MyRequests';
import './App.css';
import './Dashboard.css';
import './ClientAuth.css';
import './Signup.css';
import './ClientHome.css';
import './ClientRequest.css';
import './MyRequests.css';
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
      <Route path="/client-request" element={<ClientRequest />} />
      <Route path="/my-requests" element={<MyRequests />} />
    </Routes>
  );
}

export default App;

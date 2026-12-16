
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import ClientLogin from './pages/ClientLogin';
import ClientHome from './pages/ClientHome';
import ClientRequest from './pages/ClientRequest';
import MyRequests from './pages/MyRequests';
import CaregiverLogin from './pages/CaregiverLogin';
import CaregiverDashboard from './pages/CaregiverDashboard';
import CaregiverManagement from './pages/CaregiverManagement';
import HRManagement from './pages/HRManagement';
import HRLogin from './pages/HRLogin';
import HRCaregiverDirectory from './pages/HRCaregiverDirectory';
import ClientManagement from './pages/ClientManagement';
import './App.css';
import './Dashboard.css';
import './ClientAuth.css';
import './Signup.css';
import './ClientHome.css';
import './ClientRequest.css';
import './MyRequests.css';
import './CaregiverLogin.css';
import './CaregiverDashboard.css';
import './CaregiverManagement.css';
import './AdminDashboard.css';
import './HRCaregiverDirectory.css';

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
      <Route
  path="/hr-caregivers"
  element={<HRCaregiverDirectory />}
/>
      <Route path="/signup" element={<Signup />} />
      <Route path="/client-login" element={<ClientLogin />} />
      <Route path="/client-home" element={<ClientHome />} />
      <Route path="/client-request" element={<ClientRequest />} />
      <Route path="/my-requests" element={<MyRequests />} />
      <Route path="/caregiver-login" element={<CaregiverLogin />}/>
      <Route path="/caregiver-dashboard" element={<CaregiverDashboard />}/>
      <Route path="/caregiver-management" element={<CaregiverManagement />}/>
      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/hr-management" element={<HRManagement />} />
      <Route path="/hr-login" element={<HRLogin />} />
      <Route
  path="/client-management"
  element={<ClientManagement />}
/>
      
    </Routes>
  );
}

export default App;

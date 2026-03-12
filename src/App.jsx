import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SelectRole from "./pages/selectRole";
import AuthPage from "./pages/Authpage";       
import PatientAuth from "./pages/patientAuth";
import DoctorDashboard from "./pages/DoctorDashboard";

function App() {
  return (

    <Router>

      <Routes>

        <Route path="/" element={<SelectRole />} />

        <Route path="/doctor-auth" element={<AuthPage />} />

        <Route path="/patient-auth" element={<PatientAuth />} />

        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />

      </Routes>

    </Router>

  );
}

export default App;
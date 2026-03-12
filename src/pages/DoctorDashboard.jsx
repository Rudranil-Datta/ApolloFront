import { useEffect, useState } from "react";
import axios from "axios";

export default function DoctorDashboard() {

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {

    const fetchDashboard = async () => {

      try {

        const res = await axios.get(
          "http://localhost:4444/doctors/dashboard",
          { withCredentials: true }
        );

        setDashboard(res.data.dashboard);

      } catch (error) {

        console.log(error);

      }

    };

    fetchDashboard();

  }, []);

  if (!dashboard) {
    return <h2 className="text-center mt-10">Loading Dashboard...</h2>;
  }

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold mb-8 text-blue-700">
        Doctor Dashboard
      </h1>

      {/* Stats */}

      <div className="grid grid-cols-4 gap-6 mb-10">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">
            Assigned Patients
          </h2>
          <p className="text-3xl text-blue-600">
            {dashboard.assignedPatients}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">
            High Risk Patients
          </h2>
          <p className="text-3xl text-red-500">
            {dashboard.highRiskPatients.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">
            Critical Alerts
          </h2>
          <p className="text-3xl text-red-600">
            {dashboard.criticalAlerts.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">
            Recent Alerts
          </h2>
          <p className="text-3xl text-yellow-600">
            {dashboard.recentAlerts.length}
          </p>
        </div>

      </div>

      {/* High Risk Patients */}

      <div className="bg-white p-6 rounded-xl shadow mb-8">

        <h2 className="text-xl font-bold mb-4 text-red-600">
          High Risk Patients
        </h2>

        {dashboard.highRiskPatients.map((risk) => (

          <div key={risk._id} className="border-b py-2">

            <p className="font-semibold">
              {risk.patientId.name}
            </p>

            <p className="text-sm text-gray-600">
              Severity: {risk.severityLevel}
            </p>

          </div>

        ))}

      </div>

      {/* Critical Alerts */}

      <div className="bg-white p-6 rounded-xl shadow mb-8">

        <h2 className="text-xl font-bold mb-4 text-red-700">
          Critical Alerts
        </h2>

        {dashboard.criticalAlerts.map((alert) => (

          <div key={alert._id} className="border-b py-2">

            <p className="font-semibold">
              {alert.patientId.name}
            </p>

            <p className="text-sm text-gray-600">
              {alert.message}
            </p>

          </div>

        ))}

      </div>

      {/* Recent Vitals */}

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-bold mb-4 text-blue-700">
          Recent Vitals
        </h2>

        {dashboard.recentVitals.map((vital) => (

          <div key={vital._id} className="border-b py-2">

            <p className="font-semibold">
              {vital.patientId.name}
            </p>

            <p className="text-sm text-gray-600">
              Heart Rate: {vital.heartRate} | BP: {vital.bloodPressure}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}
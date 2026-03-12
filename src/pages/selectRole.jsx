import { useNavigate } from "react-router-dom";

export default function SelectRole() {

  const navigate = useNavigate();

  return (

    <div className="h-screen flex justify-center items-center bg-gradient-to-r from-blue-200 to-blue-400">

      <div className="bg-white p-10 rounded-2xl shadow-2xl text-center w-96">

        <h1 className="text-3xl font-bold mb-6 text-blue-700">
          Welcome
        </h1>

        <p className="mb-6 text-gray-600">
          Please select your role
        </p>

        <button
          onClick={() => navigate("/doctor-auth")}
          className="w-full bg-blue-600 text-white p-3 rounded-lg mb-4 hover:bg-blue-700"
        >
          Doctor
        </button>

        <button
          onClick={() => navigate("/patient-auth")}
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
        >
          Patient
        </button>

      </div>

    </div>

  );
}
import { useState } from "react";
import axios from "axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { User, Mail, Calendar, Building2 } from "lucide-react";

export default function CreateWarden() {

  const token = localStorage.getItem("token");

  const [generatedData, setGeneratedData] = useState(null);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    date_of_birth: "",
    assigned_block: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 VALIDATION
  const validate = () => {
    if (!formData.first_name || !formData.last_name || !formData.email || !formData.assigned_block) {
      setError("Please fill all required fields (*)");
      return false;
    }

    if (!formData.email.includes("@")) {
      setError("Enter valid email");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await axios.post(
        "http://localhost:5000/api/wardens/create",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setGeneratedData({
  warden_id: res.data.warden?.warden_id,
  generated_password: res.data.generated_password,
});

      setFormData({
        first_name: "",
        middle_name: "",
        last_name: "",
        date_of_birth: "",
        assigned_block: "",
        email: "",
      });

    } catch (error) {
      setError(error.response?.data?.message || "Error creating warden");
    }
  };

  return (
    <DashboardLayout>

      <div className="flex justify-center items-center min-h-[85vh] px-4">

        <div className="w-full max-w-3xl bg-white/90 backdrop-blur-xl
        border border-gray-200 shadow-2xl rounded-3xl p-10">

          {/* HEADER */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold text-gray-800">
              Register Warden
            </h2>
            <p className="text-gray-500 mt-2">
              Fields marked with * are mandatory
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-4 bg-red-100 text-red-600 p-3 rounded text-center">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {generatedData && (
            <div className="mb-6 p-5 rounded-xl bg-green-100 border text-green-800">
              <p className="font-semibold">✅ Warden Created Successfully</p>
              <p>ID: {generatedData.warden_id}</p>
              <p>Password: {generatedData.generated_password}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NAME */}
            <div className="grid md:grid-cols-2 gap-5">

              <div className="input-group">
                <User className="icon" />
                <input
                  name="first_name"
                  placeholder="First Name *"
                  value={formData.first_name}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <User className="icon" />
                <input
                  name="middle_name"
                  placeholder="Middle Name"
                  value={formData.middle_name}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="input-group">
              <User className="icon" />
              <input
                name="last_name"
                placeholder="Last Name *"
                value={formData.last_name}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <Calendar className="icon" />
              <input
                type="date"
                name="date_of_birth"
                value={formData.date_of_birth}
                onChange={handleChange}
              />
            </div>

            {/* 🔥 BLOCK (INPUT ONLY - NO LOGIC CHANGE) */}
            <div className="input-group">
              <Building2 className="icon" />
              <input
                type="text"
                name="assigned_block"
                placeholder="Assigned Block * (e.g. A, B1, Hostel-2)"
                value={formData.assigned_block}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <Mail className="icon" />
              <input
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <button className="submit-btn">
              🚀 Register Warden
            </button>

          </form>
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .input-group {
          display: flex;
          align-items: center;
          border: 1px solid #ddd;
          border-radius: 12px;
          padding: 12px;
          transition: 0.3s;
        }

        .input-group:hover {
          border-color: #6366f1;
        }

        .input-group input {
          border: none;
          outline: none;
          flex: 1;
          padding: 8px;
          font-size: 15px;
          background: transparent;
        }

        .icon {
          color: #6366f1;
          margin-right: 10px;
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          background: linear-gradient(90deg, #6366f1, #9333ea);
          color: white;
          font-weight: bold;
          font-size: 16px;
          transition: 0.3s;
        }

        .submit-btn:hover {
          transform: scale(1.03);
          box-shadow: 0 10px 25px rgba(99,102,241,0.4);
        }
      `}</style>

    </DashboardLayout>
  );
}
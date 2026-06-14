import { useState } from "react";
import axios from "axios";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { User, Mail, Phone, Home, Calendar, VenusAndMars, Bed, CreditCard } from "lucide-react";

export default function CreateStudent() {

  const [formData, setFormData] = useState({
    enrollment_no: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    email: "",
    student_mobile: "",
    parent_mobile: "",
    permanent_address: "",
    gender: "",
    date_of_birth: "",
    admission_date: "",
    medical_issues: "",
    room_no: "",
    total_fee: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/students",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setSuccess(res.data);

      setFormData({
        enrollment_no: "",
        first_name: "",
        middle_name: "",
        last_name: "",
        email: "",
        student_mobile: "",
        parent_mobile: "",
        permanent_address: "",
        gender: "",
        date_of_birth: "",
        admission_date: "",
        medical_issues: "",
        room_no: "",
        total_fee: ""
      });

    } catch (err) {
      setError(err.response?.data?.message || "Error creating student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>

      <div className="flex justify-center items-center min-h-[85vh] px-4">

        <div className="w-full max-w-4xl bg-white/90 backdrop-blur-xl
        border shadow-2xl rounded-3xl p-10">

          {/* HEADER */}
          <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold text-gray-800">
              Register Student
            </h2>
            <p className="text-gray-500 mt-2">
              Fill student details carefully
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="mb-4 bg-red-100 text-red-600 p-3 rounded text-center">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="mb-6 bg-green-100 p-4 rounded text-green-800">
              <p className="font-semibold">✅ Student Created</p>
              <p>ID: {success.student_id}</p>
              <p>Enrollment: {success.enrollment_no}</p>
              <p>Password: {success.generated_password}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* GRID */}
            <div className="grid md:grid-cols-2 gap-5">

              <div className="input-group">
                <User className="icon" />
                <input name="enrollment_no" placeholder="Enrollment No *" value={formData.enrollment_no} onChange={handleChange} required />
              </div>

              <div className="input-group">
                <User className="icon" />
                <input name="first_name" placeholder="First Name *" value={formData.first_name} onChange={handleChange} required />
              </div>

              <div className="input-group">
                <User className="icon" />
                <input name="middle_name" placeholder="Middle Name" value={formData.middle_name} onChange={handleChange} />
              </div>

              <div className="input-group">
                <User className="icon" />
                <input name="last_name" placeholder="Last Name *" value={formData.last_name} onChange={handleChange} required />
              </div>

              <div className="input-group">
                <Mail className="icon" />
                <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="input-group">
                <Phone className="icon" />
                <input name="student_mobile" placeholder="Student Mobile" value={formData.student_mobile} onChange={handleChange} />
              </div>

              <div className="input-group">
                <Phone className="icon" />
                <input name="parent_mobile" placeholder="Parent Mobile" value={formData.parent_mobile} onChange={handleChange} />
              </div>

              <div className="input-group">
                <Home className="icon" />
                <input name="permanent_address" placeholder="Permanent Address" value={formData.permanent_address} onChange={handleChange} />
              </div>

              <div className="input-group">
                <Calendar className="icon" />
                <input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} />
              </div>

              <div className="input-group">
                <Calendar className="icon" />
                <input type="date" name="admission_date" value={formData.admission_date} onChange={handleChange} />
              </div>

              <div className="input-group">
                <VenusAndMars className="icon" />
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="input-group">
                <Bed className="icon" />
                <input name="room_no" placeholder="Room No" value={formData.room_no} onChange={handleChange} />
              </div>

              <div className="input-group">
                <CreditCard className="icon" />
                <input type="number" name="total_fee" placeholder="Total Fee" value={formData.total_fee} onChange={handleChange} />
              </div>

            </div>

            <div className="input-group">
              <input name="medical_issues" placeholder="Medical Issues" value={formData.medical_issues} onChange={handleChange} />
            </div>

            <button className="submit-btn">
              {loading ? "Creating..." : "🚀 Register Student"}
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

        .input-group input,
        .input-group select {
          border: none;
          outline: none;
          flex: 1;
          padding: 6px;
          background: transparent;
        }

        .icon {
          margin-right: 10px;
          color: #6366f1;
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          background: linear-gradient(90deg, #6366f1, #9333ea);
          color: white;
          font-weight: bold;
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
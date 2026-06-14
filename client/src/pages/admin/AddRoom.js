import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

export default function AddRoom() {
  const [form, setForm] = useState({
    block_no: "",
    room_no: "",
    capacity: "",
    room_type: "",
    rent_per_month: "",
  });

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= HANDLE SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/rooms",
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // ✅ CORRECT NAVIGATION (FIXED)
      navigate("/admin-dashboard", { replace: true });

    } catch (error) {
      console.error("ADD ROOM ERROR:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to add room");
    }
  };

  return (
  <DashboardLayout>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-6">

      <div className="w-full max-w-xl bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl shadow-2xl p-8">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Add New Room</h2>
          <p className="text-gray-500 text-sm mt-1">
            Fill details to create a new room
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* BLOCK */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Block</label>
            <input
              type="text"
              name="block_no"
              placeholder="Enter block (A/B/C)"
              value={form.block_no}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* ROOM NO */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Room Number</label>
            <input
              type="text"
              name="room_no"
              placeholder="Enter room number"
              value={form.room_no}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* CAPACITY */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Capacity</label>
            <input
              type="number"
              name="capacity"
              placeholder="Enter capacity"
              value={form.capacity}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* ROOM TYPE */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Room Type</label>
            <select
              name="room_type"
              value={form.room_type}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            >
              <option value="">Select Room Type</option>
              <option value="AC">AC</option>
              <option value="Non-AC">Non-AC</option>
            </select>
          </div>

          {/* RENT */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Monthly Rent</label>
            <input
              type="number"
              name="rent_per_month"
              placeholder="Enter rent amount"
              value={form.rent_per_month}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white py-3 rounded-xl font-semibold shadow-lg transition duration-300"
          >
            Add Room
          </button>

        </form>

      </div>

    </div>
  </DashboardLayout>
);
}
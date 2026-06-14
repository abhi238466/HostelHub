import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

export default function EditRoom() {

  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [room, setRoom] = useState({
    block_no: "",
    room_no: "",
    room_type: "Non-AC",
    capacity: "",
    occupied_beds: 0,
    rent_per_month: "",
  });

  const [loading, setLoading] = useState(true);

  // ================= FETCH ROOM =================
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/rooms/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setRoom(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Fetch Room Error:", error);
        alert("Failed to load room");
      }
    };

    fetchRoom();
  }, [id, token]);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setRoom((prev) => ({
      ...prev,
      [name]:
        name === "capacity" ||
        name === "occupied_beds" ||
        name === "rent_per_month"
          ? Number(value)
          : value,
    }));
  };

  // ================= UPDATE ROOM =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/rooms/${id}`,
        room,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Room updated successfully");

      // ✅ SAME AS ADD ROOM
      const user = JSON.parse(localStorage.getItem("user"));

        if (user?.role === "admin") {
          navigate("/admin-dashboard", { replace: true });
        } else {
          navigate("/warden-dashboard", { replace: true });
        }

    } catch (error) {
      console.error("Update Error:", error);
      alert("Update failed");
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
  <DashboardLayout>
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-6">

      <div className="w-full max-w-xl bg-white/80 backdrop-blur-lg border border-gray-200 rounded-3xl shadow-2xl p-8">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Edit Room</h2>
          <p className="text-gray-500 text-sm mt-1">
            Update room details easily
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Block */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Block</label>
            <input
              type="text"
              name="block_no"
              value={room.block_no}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* Room No */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Room Number</label>
            <input
              type="text"
              name="room_no"
              value={room.room_no}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* Room Type */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Room Type</label>
            <select
              name="room_type"
              value={room.room_type}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            >
              <option value="AC">AC</option>
              <option value="Non-AC">Non-AC</option>
            </select>
          </div>

          {/* Capacity */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Capacity</label>
            <input
              type="number"
              name="capacity"
              value={room.capacity}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* Occupied Beds */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Occupied Beds</label>
            <input
              type="number"
              name="occupied_beds"
              value={room.occupied_beds}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
            />
          </div>

          {/* Rent */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Monthly Rent</label>
            <input
              type="number"
              name="rent_per_month"
              value={room.rent_per_month}
              onChange={handleChange}
              className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
              required
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 pt-2">

            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white py-3 rounded-xl font-semibold shadow-lg transition"
            >
              Update Room
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin-dashboard")}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-xl font-semibold transition"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  </DashboardLayout>
);
}
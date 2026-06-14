import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import logo from "../assets/newlogo.png";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("admin");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const [otp, setOtp] = useState("");

  // ✅ NEW STATE
  const [otpSent, setOtpSent] = useState(false);

  // 🔥 Auto hide messages
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // 🔥 HARD RESET
  const switchMode = (m) => {
    setMode(m);

    setEmail("");
    setPassword("");
    setNewPassword("");
    setFirstName("");
    setLastName("");
    setOtp("");
    setOtpSent(false); // ✅ reset

    setShowPassword(false);
    setShowNewPassword(false);

    setError("");
    setSuccess("");
  };

  // ================= SEND OTP =================
  const handleSendOtp = async () => {
    if (!email) return setError("Enter email first");

    try {
      await axios.post("http://localhost:5000/api/auth/send-otp", {
  email,
  role   // 🔥 ADD THIS
});

      // ✅ UPDATED MESSAGE + STATE
      setSuccess("OTP sent successfully to your email. Please verify.");
      setOtpSent(true);

    } catch (err) {
      setError(err?.response?.data?.message || "Failed to send OTP");
    }
  };

  // ================= LOGIN =================
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return setError("Enter email & password");
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password, role }
      );

      localStorage.clear();
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setSuccess("Login successful");

      setTimeout(() => {
        const role = res.data.user.role;
        if (role === "admin") navigate("/admin-dashboard");
        else if (role === "warden") navigate("/warden-dashboard");
        else navigate("/student-dashboard");
      }, 800);
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  // ================= REGISTER =================
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !password) {
      return setError("All fields required");
    }

    if (!otp) return setError("Enter OTP");

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/auth/register-admin", {
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        otp,
      });

      setSuccess("Admin created successfully");

      setTimeout(() => {
        switchMode("login");
      }, 1200);
    } catch (err) {
      setError(err?.response?.data?.message || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  // ================= FORGOT =================
  const handleForgot = async (e) => {
    e.preventDefault();

    if (!email || !newPassword) {
      return setError("Enter email & new password");
    }

    if (!otp) return setError("Enter OTP");

    try {
      setLoading(true);

      const res = await axios.post(
  "http://localhost:5000/api/auth/reset-password",
  { email, newPassword, otp, role } // 🔥 ADD THIS
);

      setSuccess(res.data.message || "Password updated");

      setTimeout(() => {
        switchMode("login");
      }, 1200);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-600">
    
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl p-14">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="text-center space-y-5">
            <img src={logo} className="w-52 mx-auto" />

            <h2 className="text-4xl font-bold text-gray-800">
              {mode === "login" && "Welcome Back"}
              {mode === "register" && "Create Admin"}
              {mode === "forgot" && "Reset Password"}
            </h2>

            <p className="text-gray-500 text-lg">
              Smart Hostel Management System
            </p>

            {/* ROLE SELECTOR */}
            <div className="flex justify-center mt-6">
              <div className="bg-gray-100 p-1 rounded-full flex shadow-inner">
                {["admin", "warden", "student"].map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      setMode("login");

                      setEmail("");
                      setPassword("");
                      setNewPassword("");
                      setFirstName("");
                      setLastName("");
                      setOtp("");
                      setOtpSent(false);

                      setShowPassword(false);
                      setShowNewPassword(false);

                      setError("");
                      setSuccess("");
                    }}
                    className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-300 ${
                      role === r
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md scale-105"
                        : "text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              {role === "admin" && "Admin can create users"}
              {role === "warden" && "Login & manage hostel"}
              {role === "student" && "Login to view details"}
            </p>
          </div>

          {/* RIGHT */}
          <div>

            {error && (
              <div className="bg-red-100 text-red-600 p-3 mb-3 rounded text-center">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-100 text-green-600 p-3 mb-3 rounded text-center">
                {success}
              </div>
            )}

            <form
              onSubmit={
                mode === "login"
                  ? handleLogin
                  : mode === "register"
                  ? handleRegister
                  : handleForgot
              }
              className="space-y-5"
            >

              {mode === "register" && (
                <>
                  <input
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full p-4 border rounded-xl"
                  />

                  <input
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full p-4 border rounded-xl"
                  />

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full p-4 border rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </>
              )}

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 border rounded-xl"
              />

              {/* ✅ UPDATED SEND OTP BUTTON */}
              {(mode === "forgot" || mode === "register") && (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className={`w-full py-2 rounded ${
                    otpSent
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100"
                  }`}
                >
                  {otpSent ? "OTP Sent ✔" : "Send OTP"}
                </button>
              )}

              {/* ✅ OTP INPUT CONTROL */}
              {(mode === "forgot" || mode === "register") && otpSent && (
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full p-4 border rounded-xl"
                />
              )}

              {mode === "login" && (
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-4 border rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              )}

              {mode === "forgot" && (
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    placeholder="New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full p-4 border rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    {showNewPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              )}

              <button className="w-full bg-indigo-600 text-white py-4 rounded-xl text-lg">
                {loading ? "Please wait..." : "Submit"}
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => switchMode("login")}
                className="bg-blue-100 py-2 rounded"
              >
                Login
              </button>

              {role === "admin" && (
                <button
                  onClick={() => switchMode("register")}
                  className="bg-green-100 py-2 rounded"
                >
                  Create Admin
                </button>
              )}

              <button
                onClick={() => switchMode("forgot")}
                className="bg-red-100 py-2 rounded"
              >
                Forgot Password
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
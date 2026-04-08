import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../../index/authIndex/authIndex";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, signedIn } = useSelector((state) => state.auth);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      login({
        identifier,
        password,
      })
    );
  };

  // 🔑 Redirect after successful login
  useEffect(() => {
    if (signedIn) {
      navigate("/dashboard"); // PortalPage.jsx route
    }
  }, [signedIn, navigate]);

  return (
    <div className="flex items-center justify-center w-full">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-sm w-full border border-[#e0d8c8]">

        <h1 className="text-3xl font-semibold text-center mb-6 text-[#4a3f35] tracking-wide">
          Welcome Back
        </h1>

        {/* LOGIN FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email / Username */}
          <div>
            <label className="block mb-1 text-sm text-[#4a3f35]">
              Email or Username
            </label>
            <input
              type="text"
              className="w-full px-3 py-2 rounded-md border border-[#d5cdbf] bg-[#faf7f2]
                         focus:outline-none focus:ring-2 focus:ring-[#c39a6b]"
              placeholder="Enter email or username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm text-[#4a3f35]">
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 rounded-md border border-[#d5cdbf] bg-[#faf7f2]
                         focus:outline-none focus:ring-2 focus:ring-[#c39a6b]"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-[#c39a6b] hover:bg-[#a47e53] transition
                       rounded-md font-medium text-white"
          >
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>

        {/* ERROR */}
        {error && (
          <p className="text-red-600 mt-3 text-center text-sm">{error}</p>
        )}

      </div>
    </div>
  );
};

export default Login;

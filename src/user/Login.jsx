import axios from "axios";
import { X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    let handleSubmit = async (e) => {
        e.preventDefault();

        let data = {
            email: email,
            password: password,
        }

        try {
            let result = await axios({
                url: "http://localhost:8000/user/login",
                method: "POST",
                data: data,
            })

            localStorage.setItem("userId", result.data.result._id);
            
            setEmail("");
            setPassword("");

            toast.success("Login successful");
            navigate("/dashboard");
        } catch (error) {
            toast.error(error.response.data.message);
        }
    };
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-pink-50 to-white overflow-hidden">
        {/* Blurred glow shapes - pink */}
        <div className="absolute w-[420px] h-[420px] rounded-full bg-pink-300 opacity-30 blur-[90px] -top-28 -left-24" />
        <div className="absolute w-[380px] h-[380px] rounded-full bg-rose-300 opacity-25 blur-[90px] -bottom-24 -right-20" />

        <form
            onSubmit={handleSubmit}
            className="relative z-10 bg-white/70 backdrop-blur-xl border border-pink-100 rounded-xl w-full max-w-[400px] px-8 py-10 shadow-2xl shadow-pink-200/50"
        >
            <button
                type="button"
                aria-label="Close"
                onClick={() => navigate("/dashboard")}
                className="absolute top-4 right-4 w-[30px] h-[30px] flex items-center justify-center rounded-full bg-pink-50 border border-pink-200 text-pink-500 cursor-pointer transition-colors hover:bg-pink-100"
            >
                <X size={16} strokeWidth={2} />
            </button>

            <div className="text-center mb-2">
                <span className="inline-block text-[11px] font-semibold tracking-widest uppercase text-pink-600 bg-pink-100 border border-pink-200 rounded-full px-3 py-1">
                    Project LMS
                </span>
            </div>

            <h2 className="text-pink-900 text-2xl font-bold text-center mt-4 mb-7 tracking-tight">
                Login to your account
            </h2>

            <div className="mb-[18px]">
                <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">
                    Email
                </label>
                <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors placeholder:text-pink-300 focus:border-pink-400 focus:bg-white"
                />
            </div>

            <div className="mb-[18px]">
                <label className="block text-pink-700/70 text-[13px] font-medium mb-1.5">
                    Password
                </label>
                <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white border border-pink-200 rounded-[7px] px-3.5 py-2.5 text-pink-900 text-sm outline-none transition-colors placeholder:text-pink-300 focus:border-pink-400 focus:bg-white"
                />
            </div>

            <button
                type="submit"
                className="w-full bg-pink-500 text-white rounded-[7px] py-3 text-sm font-semibold cursor-pointer mt-2.5 transition-transform hover:bg-pink-600 active:scale-[0.98]"
            >
                Login
            </button>

            <p className="text-center text-pink-700/60 text-[13px] mt-5">
                Don't have an account?{" "}
                <Link to="/user/sign-up" className="text-pink-600 font-medium hover:underline">
                    Sign up
                </Link>
            </p>
        </form>
    </div>
  )
}

export default Login
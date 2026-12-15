import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import axios from "axios";
import { API } from "../api";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage("");

        try {
            const response = await axios.post(
                `${API}/login/`,
                {
                    username: formData.username,
                    password: formData.password,
                }
            );
            const { access, refresh } = response.data;

            if (!access || !refresh) {
                setErrorMessage("Login response did not include both tokens.");
                return;
            }

            localStorage.setItem("access", access);
            localStorage.setItem("refresh", refresh);
            navigate(location.state?.from || "/");
        } catch (error) {
            const detail = axios.isAxiosError(error)
                ? error.response?.data?.detail
                : null;
            setErrorMessage(
                typeof detail === "string"
                    ? detail
                    : "Unable to sign in. Check your credentials and try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="mt-30 mx-auto flex min-h-[calc(100vh-14rem)] w-1/2 items-center justify-center bg-[#fafafa] px-4">

            <div className="w-full max-w-md">


                {/* Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">

                    <h1 className="text-2xl font-semibold text-gray-900">
                        Sign in
                    </h1>

                    <p className="text-sm text-gray-500 mt-2 mb-6">
                        Enter your details to access your account.
                    </p>



                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label
                                htmlFor="username"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                username
                            </label>

                            <input
                                id="username"
                                name="username"
                                type="text"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                required
                                className="w-full h-11 px-4 border border-gray-300 rounded-lg outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex justify-between items-center mb-2">

                                <label
                                    htmlFor="password"
                                    className="text-sm font-medium text-gray-700"
                                >
                                    Password
                                </label>

                                <Link
                                    to="/forgot-password"
                                    className="text-xs text-gray-500 hover:text-black"
                                >
                                    Forgot password?
                                </Link>

                            </div>

                            <div className="relative">

                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full h-11 px-4 pr-11 border border-gray-300 rounded-lg outline-none focus:border-black focus:ring-1 focus:ring-black transition"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
                                >
                                    {showPassword ? (
                                        <IoEyeOffOutline size={20} />
                                    ) : (
                                        <IoEyeOutline size={20} />
                                    )}
                                </button>

                            </div>
                        </div>

                        {/* Remember me */}
                        <div className="flex items-center gap-2">

                            <input
                                id="remember"
                                type="checkbox"
                                className="w-4 h-4 accent-black"
                            />

                            <label
                                htmlFor="remember"
                                className="text-sm text-gray-600"
                            >
                                Remember me
                            </label>

                        </div>

                        {errorMessage && (
                            <p role="alert" className="text-sm text-red-600">
                                {errorMessage}
                            </p>
                        )}

                        {/* Login button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full h-11 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? "Signing in..." : "Sign in"}
                        </button>

                    </form>

                    {/* Register */}
                    <p className="text-center text-sm text-gray-500 mt-6">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="text-black font-medium hover:underline"
                        >
                            Create account
                        </Link>
                    </p>

                </div>

                {/* Footer */}
                <p className="text-center text-xs text-gray-400 mt-6">
                    By continuing, you agree to our Terms and Privacy Policy.
                </p>

            </div>

        </div>
    );
}

export default Login;
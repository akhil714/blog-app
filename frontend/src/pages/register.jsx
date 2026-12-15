import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API } from "../api";

function getErrorMessage(error) {
    const data = axios.isAxiosError(error) ? error.response?.data : null;
    if (typeof data?.detail === "string") {
        return data.detail;
    }

    if (data && typeof data === "object") {
        const firstError = Object.values(data).flat()[0];
        if (typeof firstError === "string") {
            return firstError;
        }
    }

    return "Unable to create your account. Please try again.";
}

function Register() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage("");

        if (formData.password !== formData.confirmPassword) {
            setErrorMessage("Passwords do not match.");
            return;
        }

        setIsSubmitting(true);
        try {
            await axios.post(`${API}/createuser/`, {
                first_name: formData.first_name,
                last_name: formData.last_name,
                username: formData.username,
                email: formData.email,
                password: formData.password,
            });
            navigate("/login");
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="mx-auto mt-30 flex min-h-[calc(100vh-14rem)] w-full max-w-xl items-center justify-center bg-[#fafafa] px-4">
            <section className="w-full">
                <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Create your account
                    </h1>
                    <p className="mb-6 mt-2 text-sm text-gray-500">
                        Join DailyScope and start sharing your stories.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="block text-sm font-medium text-gray-700">
                                First name
                                <input
                                    name="first_name"
                                    type="text"
                                    autoComplete="given-name"
                                    value={formData.first_name}
                                    onChange={handleChange}
                                    className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                                />
                            </label>
                            <label className="block text-sm font-medium text-gray-700">
                                Last name
                                <input
                                    name="last_name"
                                    type="text"
                                    autoComplete="family-name"
                                    value={formData.last_name}
                                    onChange={handleChange}
                                    className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                                />
                            </label>
                        </div>

                        <label className="block text-sm font-medium text-gray-700">
                            Username
                            <input
                                name="username"
                                type="text"
                                autoComplete="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                            />
                        </label>

                        <label className="block text-sm font-medium text-gray-700">
                            Email
                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                            />
                        </label>

                        <label className="block text-sm font-medium text-gray-700">
                            Password
                            <input
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
                                required
                                className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                            />
                        </label>

                        <label className="block text-sm font-medium text-gray-700">
                            Confirm password
                            <input
                                name="confirmPassword"
                                type="password"
                                autoComplete="new-password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                minLength={8}
                                required
                                className="mt-2 h-11 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                            />
                        </label>

                        {errorMessage && (
                            <p role="alert" className="text-sm text-red-600">
                                {errorMessage}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="h-11 w-full rounded-full bg-black font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? "Creating account..." : "Create account"}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-medium text-black hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}

export default Register;

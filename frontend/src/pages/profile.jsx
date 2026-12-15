import { useEffect, useState } from "react";
import axios from "axios";
import { API } from "../api";

const API_URL = `${API}/users`;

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

    return "Unable to load or save your profile. Please try again.";
}

function Profile() {
    const [user, setUser] = useState(null);
    const [editUser, setEditUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(
        () => Boolean(localStorage.getItem("access"))
    );
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState(() =>
        localStorage.getItem("access") ? "" : "Sign in to view your profile."
    );

    useEffect(() => {
        const accessToken = localStorage.getItem("access");
        if (!accessToken) {
            return;
        }

        axios
            .get(API_URL, {
                headers: { Authorization: `Bearer ${accessToken}` },
            })
            .then((response) => setUser(response.data))
            .catch((error) => setErrorMessage(getErrorMessage(error)))
            .finally(() => setIsLoading(false));
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setEditUser((previousUser) => ({
            ...previousUser,
            [name]: value,
        }));
    };

    const startEditing = () => {
        setEditUser({ ...user });
        setErrorMessage("");
        setIsEditing(true);
    };

    const saveChanges = async (event) => {
        event.preventDefault();
        const accessToken = localStorage.getItem("access");
        if (!accessToken) {
            setErrorMessage("Your session has expired. Sign in again.");
            return;
        }

        setIsSaving(true);
        setErrorMessage("");
        try {
            const response = await axios.put(API_URL, {
                first_name: editUser.first_name,
                last_name: editUser.last_name,
                email: editUser.email,
            }, {
                headers: { Authorization: `Bearer ${accessToken}` },
            });
            setUser(response.data);
            setEditUser(null);
            setIsEditing(false);
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return <p className="mx-auto mt-30 w-1/2">Loading profile...</p>;
    }

    if (!user) {
        return (
            <p role="alert" className="mx-auto mt-30 w-1/2 text-red-600">
                {errorMessage}
            </p>
        );
    }

    const displayName = [user.first_name, user.last_name]
        .filter(Boolean)
        .join(" ") || user.username;

    return (
        <main className="mx-auto mt-30 min-h-screen w-1/2">
            <section className="flex flex-col gap-y-4 border-l border-zinc-200 px-3">
                <div className="flex flex-col gap-y-2 p-3">
                    <h1 className="text-3xl">{displayName}</h1>
                    <span>{user.email || "No email provided"}</span>
                    <span className="text-sm text-zinc-500">@{user.username}</span>
                </div>
                {!isEditing && (
                    <button
                        type="button"
                        className="rounded-lg bg-gray-100 p-2"
                        onClick={startEditing}
                    >
                        Edit profile
                    </button>
                )}
            </section>

            {isEditing && (
                <form className="mt-12 flex flex-col gap-y-4" onSubmit={saveChanges}>
                    <h2 className="text-3xl">Edit your profile</h2>
                    <label className="flex flex-col gap-y-1">
                        <span className="text-lg">First name</span>
                        <input
                            className="h-9 rounded-sm border border-zinc-200 px-2"
                            name="first_name"
                            value={editUser.first_name}
                            onChange={handleChange}
                        />
                    </label>
                    <label className="flex flex-col gap-y-1">
                        <span className="text-lg">Last name</span>
                        <input
                            className="h-9 rounded-sm border border-zinc-200 px-2"
                            name="last_name"
                            value={editUser.last_name}
                            onChange={handleChange}
                        />
                    </label>
                    <label className="flex flex-col gap-y-1">
                        <span className="text-lg">Email</span>
                        <input
                            className="h-9 rounded-sm border border-zinc-200 px-2"
                            type="email"
                            name="email"
                            value={editUser.email}
                            onChange={handleChange}
                        />
                    </label>
                    <div className="flex gap-3">
                        <button
                            className="rounded-sm bg-zinc-200 p-2 disabled:opacity-60"
                            type="submit"
                            disabled={isSaving}
                        >
                            {isSaving ? "Saving..." : "Save changes"}
                        </button>
                        <button
                            className="rounded-sm p-2"
                            type="button"
                            onClick={() => {
                                setIsEditing(false);
                                setEditUser(null);
                                setErrorMessage("");
                            }}
                            disabled={isSaving}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {errorMessage && (
                <p role="alert" className="mt-4 text-red-600">
                    {errorMessage}
                </p>
            )}
        </main>
    );
}

export default Profile;

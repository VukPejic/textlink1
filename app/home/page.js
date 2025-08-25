"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import WeatherForecast from "../components/WeatherForcast";

const HomePage = () => {
    const [user, setUser] = useState(null);
    const [showWeather, setShowWeather] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            router.back();
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        router.back();
    };

    return (
        <div className="flex min-h-screen bg-gradient-to-r from-purple-600 via-pink-500 to-red-500">
            <div className="w-64 bg-white p-6 shadow-lg">
                <h2 className="text-2xl font-bold mb-6">Menu</h2>
                <button
                    onClick={() => setShowWeather(!showWeather)}
                    className="w-full bg-blue-500 text-white py-2 rounded mb-4 hover:bg-blue-700 transition"
                >
                    Weather Forecast
                </button>
                <button
                    onClick={handleLogout}
                    className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-700 transition"
                >
                    Logout
                </button>
            </div>

            <div className="flex-1 flex flex-col justify-center items-center text-center text-white">
                <h1 className="text-4xl font-bold mb-4">Welcome, {user?.name}!</h1>
                <p className="text-xl mt-2">Your contact info: </p>
                <p className="text-lg">Email: {user?.email}</p>
                <p className="text-lg">Phone: {user?.phone}</p>
            </div>

            {showWeather && <WeatherForecast user={user} />}
        </div>
    );
};

export default HomePage;

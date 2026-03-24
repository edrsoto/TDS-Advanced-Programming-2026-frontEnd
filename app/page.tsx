'use client';

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHabitsThunk } from "../features/habit/habitSlice";
import { fetchRegisterUser, fetchLoginUser, addUser } from "../features/user/userSlice";
import type { RootState, AppDispatch } from '../Redux/store';
import type { Habit } from '../features/habit/habitSlice';
import Habits from './habits';

export default function Home() {
    const dispatch = useDispatch<AppDispatch>();
    const habits = useSelector((state: RootState) => state.habits.habits);
    const user = useSelector((state: RootState) => state.user.user);
    const userStatus = useSelector((state: RootState) => state.user.status);
    const userError = useSelector((state: RootState) => state.user.error);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        const token = localStorage.getItem('habitToken');
        if (token) {
            dispatch(addUser({ token, username: '' }));
        }
    }, [dispatch]);

    useEffect(() => {
        if (user && user.token) {
            localStorage.setItem('habitToken', user.token);
            dispatch(fetchHabitsThunk(user.token));
        }
    }, [user, dispatch]);

    const handleLogin = () => {
        dispatch(fetchLoginUser({ username, password }));
    };

    const handleRegister = () => {
        dispatch(fetchRegisterUser({ username, password }));
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-8 pb-20 sm:p-20 font-sans bg-gray-100">
            {!user ? (
                <div className="w-full max-w-md p-4 bg-white rounded-lg shadow-md">
                    <h1 className="text-2xl font-bold mb-4">Login / Register</h1>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                        />
                    </div>

                    <div className="flex space-x-4">
                        <button
                            onClick={handleLogin}
                            disabled={userStatus === 'loading'}
                            className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-400"
                        >
                            {userStatus === 'loading' ? 'Loading...' : 'Login'}
                        </button>
                        <button
                            onClick={handleRegister}
                            disabled={userStatus === 'loading'}
                            className="px-4 py-2 bg-green-500 text-white rounded-md disabled:bg-gray-400"
                        >
                            {userStatus === 'loading' ? 'Loading...' : 'Register'}
                        </button>
                    </div>
                    {userError && (
                        <div className="mt-4 p-2 bg-red-100 border border-red-400 text-red-700 rounded">
                            {userError}
                        </div>
                    )}
                </div>
            ) : (
                <Habits habits={habits}/>
            )}
        </div>
    );
}

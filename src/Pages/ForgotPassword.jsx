import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginIllustration from "../assets/Images/loginside.png";
import login from '../assets/Images/newlogocolored.png';

const ForgotPassword = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showResetForm, setShowResetForm] = useState(false);

    const handleForgot = (e) => {
        e.preventDefault();
        setShowResetForm(true); // show password + confirm password fields
    };

    const handleResetPassword = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        alert("Password reset successful!");
        navigate("/login");
    };

    return (
        <section className="h-screen grid grid-cols-2 overflow-hidden">

            {/* LEFT CONTENT */}
            <div className="flex flex-col justify-center px-20 bg-white">

                <img src={login} alt="logo" className="h-[50px] w-[150px] object-contain" />

                <h2 className="pt-10 pb-3 text-2xl font-extrabold mb-2 nunito text-black text-[28px]">
                    Forgot Your Password?
                </h2>

                <p className="text-black text-sm mb-8 inter">
                    {showResetForm
                        ? "Create your new password below."
                        : "Enter your username to reset your password."}
                </p>

                {/* FORM */}
                <form className="space-y-6" onSubmit={showResetForm ? handleResetPassword : handleForgot}>

                    {/* Username Input */}
                    {!showResetForm && (
                        <div>
                            <label className="block text-[18px] font-medium mb-1 inter">
                                Username
                            </label>
                            <div className="flex items-center border-b pb-1">
                                <input
                                    type="text"
                                    required
                                    className="outline-none w-full text-sm"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter your username"
                                />
                                <span className="text-gray-500 text-lg">
                                    <i className="fa-regular fa-user"></i>
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Password + Confirm Password fields */}
                    {showResetForm && (
                        <>
                            {/* Password */}
                            <div>
                                <label className="block text-[18px] font-medium mb-1 inter">
                                    New Password
                                </label>
                                <div className="flex items-center border-b pb-1">
                                    <input
                                        type="password"
                                        required
                                        className="outline-none w-full text-sm"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter new password"
                                    />
                                    <span className="text-gray-500 text-lg">
                                        <i className="fa-solid fa-lock"></i>
                                    </span>
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-[18px] font-medium mb-1 inter">
                                    Confirm Password
                                </label>
                                <div className="flex items-center border-b pb-1">
                                    <input
                                        type="password"
                                        required
                                        className="outline-none w-full text-sm"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Re-enter new password"
                                    />
                                    <span className="text-gray-500 text-lg">
                                        <i className="fa-solid fa-lock"></i>
                                    </span>
                                </div>
                            </div>
                        </>
                    )}

                    {/* BUTTON */}
                    <button
                        type="submit"
                        className="w-full bg-gray-800 text-white py-2 rounded-md hover:bg-black duration-200"
                    >
                        {showResetForm ? "Reset Password" : "Forgot Password"}
                    </button>
                </form>

                <p className="text-black nunito font-bold text-[16px] mt-6">
                    Back to <span className="cursor-pointer text-[#5465F2]" onClick={() => navigate("/login")}>Login</span>
                </p>
            </div>

            {/* RIGHT ILLUSTRATION */}
            <div
                className="relative h-full flex flex-col items-center justify-center text-white text-center px-10"
                style={{ background: "linear-gradient(to bottom, #444A60 15%, #5C6290 91%)" }}
            >
                <img src={loginIllustration} alt="illustration" className="max-w-[400px]" />

                <h3 className="font-bold text-[23px] mb-2 nunito">
                    Reset Your Password Easily
                </h3>

                <p className="text-[18px] text-gray-200 inter">
                    Securely change your password in just a few steps.
                </p>
            </div>
        </section>
    );
};

export default ForgotPassword;

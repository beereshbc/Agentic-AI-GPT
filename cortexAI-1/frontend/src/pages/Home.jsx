import React from "react";
import { FcGoogle } from "react-icons/fc";
import api from "../utils/axios";
import { auth, googleProvider } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import { useSelector } from "react-redux";

const Home = () => {

  const {userData}= useSelector(state=>state.user)
  console.log(userData);
  

  const handleLogin = async (token) => {
    try {
      const { data } = await api.post("/api/auth/login", { token: token });
      console.log(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  const googleLogin = async () => {
    try {
      const data = await signInWithPopup(auth, googleProvider);
      const token = await data.user.getIdToken();
      await handleLogin(token);
      if (token) {
        window.location.reload();
      }
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
 <div className="min-h-screen bg-[#070709] flex items-center justify-center px-5 py-10 relative overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
  {/* Subtle Architectural Grid Overlay */}
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

  {/* Ambient Glow Orbs */}
  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-blue-600/15 rounded-full blur-[130px] pointer-events-none" />
  <div className="absolute bottom-1/4 right-1/3 w-[420px] h-[420px] bg-indigo-600/15 rounded-full blur-[110px] pointer-events-none" />

  {!userData && (
    <div className="relative w-full max-w-[420px] z-10">
      {/* Main Glassmorphic Card */}
      <div className="relative bg-[#111115]/80 backdrop-blur-2xl rounded-[28px] border border-white/[0.08] shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.08)] px-8 py-11 sm:px-11 text-center">
        
        {/* Brand Emblem */}
        <div className="mx-auto mb-6 w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-indigo-500/20 border border-white/10 flex items-center justify-center shadow-inner">
          <svg
            className="w-6 h-6 text-indigo-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
            />
          </svg>
        </div>

        {/* Heading & Subcopy */}
        <h1 className="text-[26px] sm:text-[28px] font-semibold tracking-tight text-white">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent font-bold">
            UnKnowN
          </span>
        </h1>

        <p className="mt-2.5 text-[14.5px] leading-relaxed text-zinc-400 max-w-[290px] mx-auto">
          Let's explore new things, discover possibilities, and build something
          amazing together.
        </p>

        {/* Refined Divider */}
        <div className="flex items-center gap-3.5 my-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-800 to-zinc-700/60" />
          <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-[0.18em]">
            Get started
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-zinc-800 to-zinc-700/60" />
        </div>

        {/* Google Auth Button */}
        <button
          onClick={googleLogin}
          className="group relative w-full flex items-center justify-center gap-3 py-3.5 px-5 rounded-xl bg-white text-zinc-900 font-semibold text-[15px] shadow-[0_1px_2px_rgba(0,0,0,0.2),0_0_0_1px_rgba(255,255,255,0.1)] hover:bg-zinc-100 hover:shadow-[0_8px_25px_-6px_rgba(255,255,255,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111115] active:scale-[0.985] transition-all duration-200 cursor-pointer"
        >
          {/* Official Multi-color Google Icon */}
          <svg className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-105" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Legal Links */}
        <p className="mt-7 text-[11.5px] leading-relaxed text-zinc-500">
          By continuing, you agree to our{" "}
          <a
            href="#"
            className="text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:text-white hover:decoration-zinc-400 transition-colors"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:text-white hover:decoration-zinc-400 transition-colors"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>

      {/* Security Trust Footer */}
      <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
        <svg
          className="w-3.5 h-3.5 text-zinc-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
        <span>Secure authentication powered by Google</span>
      </div>
    </div>
  )}
</div>
  );
};

export default Home;

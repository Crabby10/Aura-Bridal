"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { User, Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, isAuthenticated, user } = useAuth();

  // Tab: login, register
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // Inputs
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  
  // States
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    }
  }, [isAuthenticated, user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      if (activeTab === "login") {
        const res = await login(email, password);
        if (res.success) {
          setSuccessMsg("Welcome to the Atelier!");
          setTimeout(() => {
            // Redirect will be triggered by useEffect
          }, 500);
        } else {
          setErrorMsg(res.error || "Failed to authenticate.");
        }
      } else {
        if (!name.trim()) {
          setErrorMsg("Please provide your name.");
          setLoading(false);
          return;
        }
        const res = await register(name, email, password);
        if (res.success) {
          setSuccessMsg("Account configured successfully! Loading portal...");
        } else {
          setErrorMsg(res.error || "Failed to configure account.");
        }
      }
    } catch (e) {
      setErrorMsg("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-24 bg-ivory min-h-screen flex items-center justify-center pb-24 relative overflow-hidden">
        {/* Palace Silhouette Pattern BG */}
        <div className="absolute inset-0 bg-palace-pattern opacity-10 pointer-events-none" />

        <div className="max-w-md w-full mx-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white border border-gold/25 rounded-lg shadow-2xl overflow-hidden gold-glow"
          >
            {/* Header banner */}
            <div className="bg-maroon text-center py-8 px-6 border-b border-gold/20 relative">
              <div className="absolute inset-0 bg-palace-pattern opacity-5 pointer-events-none" />
              <span className="text-[10px] text-gold uppercase tracking-[0.35em] font-semibold block mb-1">
                Aura Bridal
              </span>
              <h2 className="font-cormorant text-2xl sm:text-3xl text-gold-gradient font-bold tracking-widest uppercase">
                Atelier Account
              </h2>
            </div>

            {/* Tab selector */}
            <div className="flex border-b border-black/10 text-xs uppercase tracking-widest font-semibold">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("login");
                  setErrorMsg("");
                }}
                className={`w-1/2 py-4 text-center border-r border-black/5 transition-all ${
                  activeTab === "login"
                    ? "bg-gold/5 text-burgundy font-bold border-b-2 border-gold"
                    : "text-black/50 hover:bg-black/5"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("register");
                  setErrorMsg("");
                }}
                className={`w-1/2 py-4 text-center transition-all ${
                  activeTab === "register"
                    ? "bg-gold/5 text-burgundy font-bold border-b-2 border-gold"
                    : "text-black/50 hover:bg-black/5"
                }`}
              >
                Register
              </button>
            </div>

            {/* Form Box */}
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              
              {errorMsg && (
                <div className="bg-ruby/10 border border-ruby/30 text-ruby rounded p-3 text-xs flex items-center gap-2 font-poppins font-light">
                  <ShieldCheck size={14} className="shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="bg-emerald/10 border border-emerald/30 text-emerald rounded p-3 text-xs flex items-center gap-2 font-poppins font-semibold">
                  <ShieldCheck size={14} className="shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="space-y-4">
                {activeTab === "register" && (
                  <div className="flex flex-col">
                    <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1">
                      <User size={10} /> Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jappanjot Singh"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="border border-black/10 rounded px-3 py-2.5 text-xs bg-ivory/20 outline-none focus:border-gold font-poppins"
                    />
                  </div>
                )}

                <div className="flex flex-col">
                  <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1">
                    <Mail size={10} /> Email Coordinates
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="patron@aurabridal.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border border-black/10 rounded px-3 py-2.5 text-xs bg-ivory/20 outline-none focus:border-gold font-poppins"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-[9px] text-black/50 uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1">
                    <Lock size={10} /> Account Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border border-black/10 rounded px-3 py-2.5 text-xs bg-ivory/20 outline-none focus:border-gold font-poppins"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-burgundy hover:bg-maroon text-white text-xs uppercase tracking-widest font-bold rounded shadow transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                {loading ? "Processing..." : activeTab === "login" ? "Sign In to Atelier" : "Configure Couture Profile"}
                {!loading && <ArrowRight size={14} />}
              </button>

              {/* Login credentials helper block */}
              {activeTab === "login" && (
                <div className="bg-gold/5 border border-gold/15 rounded p-4 text-[10px] text-black/50 font-poppins space-y-1.5">
                  <p className="font-semibold uppercase tracking-wider text-burgundy flex items-center gap-1">
                    <Sparkles size={10} /> Demo Coordinates:
                  </p>
                  <div>
                    <span className="font-semibold text-black/60 block">User Access:</span>
                    <span>Email: <strong className="text-burgundy">patron@aurabridal.com</strong> | Pass: <strong className="text-burgundy">patron123</strong></span>
                  </div>
                  <div>
                    <span className="font-semibold text-black/60 block">Admin Access:</span>
                    <span>Email: <strong className="text-burgundy">admin@aurabridal.com</strong> | Pass: <strong className="text-burgundy">admin123</strong></span>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}

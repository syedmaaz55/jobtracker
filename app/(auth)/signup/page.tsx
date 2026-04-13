"use client";
import { useState } from "react";
import { auth } from "../../firebase/config"; // Relative path
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(res.user, { displayName: name });
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message.includes("email-already-in-use") ? "Email already exists." : "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center bg-black overflow-hidden px-4 font-sans">
      {/* Blue Radial Glows */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-600/40 blur-[100px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/40 blur-[100px] rounded-full translate-x-1/2 translate-y-1/2"></div>

      <div className="z-10 w-full max-w-md bg-black border border-blue-500/30 p-8 rounded-2xl shadow-[0_0_20px_rgba(59,130,246,0.1)]">
        <h1 className="text-3xl font-bold text-white mb-2 text-center tracking-tight">Register</h1>
        <p className="text-gray-500 text-center mb-8 text-sm">Create your free account today</p>

        <form onSubmit={handleSignup} className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-black border border-blue-500/20 focus:border-blue-500 text-white p-4 rounded-xl outline-none transition-all placeholder:text-gray-700"
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-black border border-blue-500/20 focus:border-blue-500 text-white p-4 rounded-xl outline-none transition-all placeholder:text-gray-700"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-black border border-blue-500/20 focus:border-blue-500 text-white p-4 rounded-xl outline-none transition-all placeholder:text-gray-700"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="text-red-500 text-xs text-center">{error}</p>}

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account? <Link href="/login" className="text-blue-500 hover:underline">Login</Link>
        </p>
      </div>
    </main>
  );
}
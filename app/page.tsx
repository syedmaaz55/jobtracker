"use client";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#050505] overflow-hidden font-sans">
      
      {/* 🌌 High-End Animated Background Elements */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      {/* Animated Grid System */}

      {/* Blue Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 blur-[140px] rounded-full"></div>
      <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full"></div>

      {/* ⚡ Pro Navbar */}
      <nav className="absolute top-0 w-full p-8 flex justify-between items-center max-w-7xl z-30">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-black text-white shadow-lg shadow-blue-500/50">J</div>
            <h1 className="text-xl font-black tracking-tighter text-white uppercase italic">
              JobTracker
            </h1>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
 
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="px-6 py-2.5 text-gray-300 hover:text-white text-sm font-bold transition-colors">
            Login
          </Link>
          <Link href="/signup" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            Sign Up
          </Link>
        </div>
      </nav>

      {/* 🚀 Hero Content */}
      <div className="relative z-10 text-center px-4 pt-20">
        <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 ">

        </div>
        
        <h1 className="text-6xl md:text-[100px] font-black text-white tracking-[ -0.05em] mb-8 leading-[0.9] uppercase italic">
          Master Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-blue-600">
            Job Hunt
          </span>
        </h1>
        
        <p className="text-gray-500 text-lg md:text-xl max-w-xl mx-auto mb-10 font-medium">
          Ditch the spreadsheets. Track applications with a high-velocity dashboard built for elite developers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <Link href="/signup" className="group relative px-10 py-5 bg-blue-600 text-white font-black rounded-2xl overflow-hidden transition-all hover:bg-blue-500 active:scale-95 shadow-2xl shadow-blue-600/20">
            Get Started — It's Free
          </Link>
          <Link href="/login" className="px-10 py-5 bg-white/5 text-white border border-white/10 rounded-2xl hover:bg-white/10 backdrop-blur-md transition-all">
            Explore Demo
          </Link>
        </div>


      </div>

      {/* Footer Text */}
      <div className="mt-20 mb-10 z-10">
          <p className="text-gray-600 text-[10px] font-bold tracking-[0.4em] uppercase">Built for the future of work</p>
      </div>

    </main>
  );
}
"use client";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { db } from "../firebase/config";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import AppTable from "../components/AppTable";
import AppModal from "../components/AppModal";

// --- Day 4: Chart Imports ---
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [jobs, setJobs] = useState<any[]>([]);

    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");

    useEffect(() => {
        if (!user) return;
        const q = query(
            collection(db, "applications"),
            where("userId", "==", user.uid),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const jobList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setJobs(jobList);
        });
        return () => unsubscribe();
    }, [user]);

    useEffect(() => {
        if (!loading && !user) router.replace("/login");
    }, [user, loading, router]);

    if (loading || !user) return null;

    const total = jobs.length;
    const interviewing = jobs.filter(j => j.status === "Interviewing").length;
    const offered = jobs.filter(j => j.status === "Offered").length;
    const rejected = jobs.filter(j => j.status === "Rejected").length;
    const pending = jobs.filter(j => j.status === "Pending").length;

    const formatNum = (num: number) => num < 10 ? `0${num}` : num;

    const chartData = {
        labels: ['Pending', 'Interviewing', 'Offered', 'Rejected'],
        datasets: [
            {
                data: [pending, interviewing, offered, rejected],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.4)',
                    'rgba(234, 179, 8, 0.4)',
                    'rgba(34, 197, 94, 0.4)',
                    'rgba(239, 68, 68, 0.4)',
                ],
                borderColor: ['#3b82f6', '#eab308', '#22c55e', '#ef4444'],
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        plugins: {
            legend: {
                display: false // Hide legend to make it cleaner
            }
        },
        cutout: '80%',
        maintainAspectRatio: false
    };

    return (
        <main className="min-h-screen bg-[#050505] text-white p-4 md:p-8 relative overflow-hidden font-sans">
            {/* Ambient Background Glow */}
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <Navbar />

                {/* Header Section - More Compact & Clean */}
                <div className="mt-16 mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                            Command <span className="text-blue-600">Center</span>
                        </h2>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mt-2">Personal Career Intelligence</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="group relative px-8 py-4 bg-blue-600 text-black font-black uppercase text-[10px] tracking-widest rounded-full transition-all  hover:text-white active:scale-95 overflow-hidden"
                    >
                        <span className="relative z-10">+ Log New Application</span>
                    </button>
                </div>

                {/* Analytics & Stats Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
                    {/* Visual Chart Card */}
                    <div className="lg:col-span-1 bg-[#0a0a0a] border border-white/5 p-6 rounded-[2.5rem] flex flex-col items-center justify-center relative">
                        <div className="h-32 w-32 relative">
                            <Doughnut data={chartData} options={chartOptions as any} />
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-black leading-none">{formatNum(total)}</span>
                                <span className="text-[8px] text-gray-500 uppercase font-bold">Total</span>
                            </div>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-2 w-full">
                            <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                <span className="text-[8px] font-bold text-gray-400 uppercase">Pending</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                <span className="text-[8px] font-bold text-gray-400 uppercase">Offers</span>
                            </div>
                        </div>
                    </div>

                    {/* Stats Cards Grid */}
                    <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <StatCard label="Live Interviews" value={formatNum(interviewing)} color="yellow" />
                        <StatCard label="Success Rate" value={total > 0 ? `${Math.round((offered / total) * 100)}%` : "0%"} color="green" />
                        <StatCard label="Rejected" value={formatNum(rejected)} color="red" />
                        <StatCard label="Applied Total" value={formatNum(total)} color="blue" />
                    </div>
                </div>

                {/* Database Feed Section */}
                <div className="bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-3xl shadow-black/50">
                    <div className="p-6 px-8 border-b border-white/5 bg-white/[0.01] flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30"></div>
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Live Database Feed</h3>
                        </div>

                        {/* Search & Filter - Integrated into Table Header */}
                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <div className="relative flex-1 md:w-64">
                                <input
                                    type="text"
                                    placeholder="SEARCH..."
                                    className="w-full bg-white/5 border border-white/10 p-3 pl-10 rounded-xl outline-none focus:border-blue-500 transition-all text-[10px] font-bold uppercase tracking-widest text-white"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                                <svg className="w-3.5 h-3.5 absolute left-4 top-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <select
                                className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-blue-500 text-[10px] font-bold uppercase tracking-widest cursor-pointer text-white"
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                            >
                                <option className="bg-[#050505]" value="All">All Status</option>
                                <option className="bg-[#050505]" value="Pending">Pending</option>
                                <option className="bg-[#050505]" value="Interviewing">Interviewing</option>
                                <option className="bg-[#050505]" value="Offered">Offered</option>
                                <option className="bg-[#050505]" value="Rejected">Rejected</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="p-2">
                         <AppTable
                            externalJobs={jobs}
                            searchTerm={searchTerm}
                            filterStatus={filterStatus}
                        />
                    </div>
                </div>
            </div>

            {isModalOpen && <AppModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
        </main>
    );
}
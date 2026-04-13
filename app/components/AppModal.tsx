"use client";
import { useState } from "react";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import {
    CircleDot,
    Target,
    Trophy,
    XCircle,
    ChevronDown,
    PlusCircle
} from "lucide-react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AppModal({ isOpen, onClose }: ModalProps) {
    const { user } = useAuth();
    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [status, setStatus] = useState("Pending");
    const [submitting, setSubmitting] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    if (!isOpen) return null;

    const statusOptions = [
        { id: "Pending", label: "Pending", icon: <CircleDot size={16} />, color: "text-blue-400" },
        { id: "Interviewing", label: "Interviewing", icon: <Target size={16} />, color: "text-yellow-400" },
        { id: "Offered", label: "Offered", icon: <Trophy size={16} />, color: "text-green-400" },
        { id: "Rejected", label: "Rejected", icon: <XCircle size={16} />, color: "text-red-400" },
    ];

    const currentOption = statusOptions.find(opt => opt.id === status);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setSubmitting(true);
        try {
            await addDoc(collection(db, "applications"), {
                company,
                position,
                status,
                userId: user.uid,
                createdAt: serverTimestamp(),
            });
            onClose();
            setCompany("");
            setPosition("");
            setStatus("Pending");
        } catch (error) {
            console.error("Error adding document: ", error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[12px]" onClick={onClose}></div>

            {/* Modal Content - Removed overflow-hidden */}
            <div className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/5 rounded-[3rem] p-8 md:p-12 shadow-[0_0_80px_rgba(0,0,0,1)]">

                {/* Decorative Top Line */}
                <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

                <div className="mb-10 flex items-center justify-between">
                    <div>
                        <h2 className="text-4xl font-black uppercase italic tracking-tighter flex items-center gap-3 text-white">
                            New <span className="text-blue-600">Mission</span>
                        </h2>
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.4em] mt-2">Initialize Data Input</p>
                    </div>
                    <PlusCircle className="text-blue-600 animate-pulse hidden md:block" size={40} />
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <div className="relative group">
                            <label className="text-[9px] font-black uppercase tracking-widest text-blue-500/60 mb-2 block ml-1">Company</label>
                            <input
                                type="text" required placeholder="e.g. NVIDIA"
                                className="w-full bg-white/[0.02] border border-white/5 p-4 rounded-2xl outline-none focus:border-blue-500 transition-all text-white font-bold"
                                value={company} onChange={(e) => setCompany(e.target.value)}
                            />
                        </div>

                        <div className="relative group">
                            <label className="text-[9px] font-black uppercase tracking-widest text-blue-500/60 mb-2 block ml-1">Role</label>
                            <input
                                type="text" required placeholder="Fullstack Engineer"
                                className="w-full bg-white/[0.02] border border-white/5 p-4 rounded-2xl outline-none focus:border-blue-500 transition-all text-white font-bold"
                                value={position} onChange={(e) => setPosition(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* --- FIXED CUSTOM DROP DOWN --- */}
                    <div className="relative">
                        <label className="text-[9px] font-black uppercase tracking-widest text-blue-500/60 mb-2 block ml-1">Initial Status</label>

                        <button
                            type="button"
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full bg-white/[0.02] border border-white/10 p-5 rounded-2xl flex items-center justify-between text-white hover:bg-white/[0.04] transition-all border-l-4 border-l-blue-600 shadow-xl"
                        >
                            <div className="flex items-center gap-3">
                                <span className={currentOption?.color}>{currentOption?.icon}</span>
                                <span className="font-black uppercase text-xs tracking-widest">
                                    {status}
                                </span>
                            </div>
                            <ChevronDown size={18} className={`text-blue-600 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
                        </button>

                        {/* Dropdown Menu - Added Z-INDEX and Adjusted Top */}
                        {/* Dropdown Menu - Changed 'top-full mt-2' to 'bottom-full mb-2' */}
                        {isDropdownOpen && (
                            <div className="absolute left-0 right-0 bottom-full mb-2 bg-[#0d0d0d] border border-white/10 rounded-[2rem] overflow-hidden z-[150] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] animate-in fade-in slide-in-from-bottom-2 duration-200">
                                {statusOptions.map((opt) => (
                                    <div
                                        key={opt.id}
                                        onClick={() => {
                                            setStatus(opt.id);
                                            setIsDropdownOpen(false);
                                        }}
                                        className="flex items-center justify-between p-5 hover:bg-blue-600/10 cursor-pointer transition-all group border-b border-white/5 last:border-0"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`${opt.color} group-hover:scale-125 transition-transform`}>
                                                {opt.icon}
                                            </div>
                                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${opt.id === status ? "text-white" : "text-gray-500 group-hover:text-gray-300"}`}>
                                                {opt.label}
                                            </span>
                                        </div>
                                        {opt.id === status && <div className="w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_10px_#2563eb]"></div>}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4 pt-6">
                        <button
                            type="button" onClick={onClose}
                            className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-600 hover:text-white transition-all"
                        >
                            Abort
                        </button>
                        <button
                            type="submit" disabled={submitting}
                            className="flex-1 bg-white text-black hover:bg-blue-600 hover:text-white py-5 rounded-[1.5rem] font-black uppercase text-[10px] tracking-[0.3em] shadow-2xl transition-all active:scale-95 disabled:opacity-30"
                        >
                            {submitting ? "Transmitting..." : "Initialize Entry"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
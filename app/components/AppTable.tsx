"use client";
import { db } from "../firebase/config";
import { doc, deleteDoc, updateDoc } from "firebase/firestore";

interface TableProps {
  externalJobs: any[];
  searchTerm: string;
  filterStatus: string;
}

export default function AppTable({ externalJobs, searchTerm, filterStatus }: TableProps) {
  
  // Day 3: Filter Logic
  const filteredJobs = externalJobs.filter(job => {
    const matchesSearch = 
      job.company?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      job.position?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === "All" || job.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const handleDelete = async (id: string) => {
    if (confirm("Maaz bhai, kya waqai ye delete karni hai?")) {
      try {
        await deleteDoc(doc(db, "applications", id));
      } catch (error) {
        console.error("Delete failed: ", error);
      }
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "applications", id), { status: newStatus });
    } catch (error) {
      console.error("Update failed: ", error);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5 bg-white/[0.01]">
            <th className="p-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Company</th>
            <th className="p-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Position</th>
            <th className="p-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Status</th>
            <th className="p-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Date</th>
            <th className="p-5 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {filteredJobs.length > 0 ? filteredJobs.map((job) => (
            <tr key={job.id} className="hover:bg-blue-600/[0.02] transition-all group">
              <td className="p-5 font-bold text-white group-hover:text-blue-500 transition-colors uppercase italic">{job.company}</td>
              <td className="p-5 text-gray-400 text-sm font-medium">{job.position}</td>
              <td className="p-5">
                <select 
                  value={job.status}
                  onChange={(e) => handleStatusUpdate(job.id, e.target.value)}
                  className={`bg-black/50 border border-white/10 text-[9px] font-black uppercase rounded-full px-2 py-1 outline-none cursor-pointer hover:border-blue-500 transition-all ${
                    job.status === "Offered" ? "text-green-500" :
                    job.status === "Rejected" ? "text-red-500" : "text-blue-500"
                  }`}
                >
                  <option className="bg-[#050505] text-white" value="Pending">Pending</option>
                  <option className="bg-[#050505] text-white" value="Interviewing">Interviewing</option>
                  <option className="bg-[#050505] text-white" value="Offered">Offered</option>
                  <option className="bg-[#050505] text-white" value="Rejected">Rejected</option>
                </select>
              </td>
              <td className="p-5 text-gray-600 text-xs font-mono">
                {job.createdAt?.toDate().toLocaleDateString() || "Recent"}
              </td>
              <td className="p-5 text-right">
                <button 
                  onClick={() => handleDelete(job.id)}
                  className="p-2 hover:bg-red-500/10 rounded-lg text-gray-600 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan={5} className="p-20 text-center text-gray-600 text-sm italic">
                {externalJobs.length === 0 ? "Database empty. Start logging!" : "No results match your filter."}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
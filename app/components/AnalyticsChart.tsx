"use client";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function AnalyticsChart({ jobs }: { jobs: any[] }) {
  // Data processing
  const stats = {
    pending: jobs.filter(j => j.status === "Pending").length,
    interviewing: jobs.filter(j => j.status === "Interviewing").length,
    offered: jobs.filter(j => j.status === "Offered").length,
    rejected: jobs.filter(j => j.status === "Rejected").length,
  };

  const data = {
    labels: ['Pending', 'Interviewing', 'Offered', 'Rejected'],
    datasets: [
      {
        label: '# of Applications',
        data: [stats.pending, stats.interviewing, stats.offered, stats.rejected],
        backgroundColor: [
          'rgba(59, 130, 246, 0.5)', // Blue
          'rgba(234, 179, 8, 0.5)',  // Yellow
          'rgba(34, 197, 94, 0.5)',  // Green
          'rgba(239, 68, 68, 0.5)',  // Red
        ],
        borderColor: [
          '#3b82f6', '#eab308', '#22c55e', '#ef4444'
        ],
        borderWidth: 2,
        hoverOffset: 15,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        labels: {
          color: 'white',
          font: { family: 'Inter', size: 12, weight: 'bold' }
        }
      }
    },
    cutout: '70%', // Isse ye sexy ring style ban jayega
  };

  return (
    <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[3rem] backdrop-blur-xl flex flex-col items-center">
      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-8">Outcome Breakdown</h4>
      <div className="w-full max-w-[250px]">
        <Doughnut data={data} options={options as any} />
      </div>
    </div>
  );
}
'use client';

import { TrendingUp, Clock, CheckCircle, Coins } from 'lucide-react';

export function ImpactStats() {
  const stats = [
    {
      value: "40%",
      label: "Cost Reduction",
      description: "Average operational savings in first year",
      icon: <Coins className="w-6 h-6 text-emerald-400" />,
      gradient: "from-emerald-500/20 to-teal-500/5"
    },
    {
      value: "10x",
      label: "Faster Processing",
      description: "Acceleration in data handling speed",
      icon: <TrendingUp className="w-6 h-6 text-indigo-400" />,
      gradient: "from-indigo-500/20 to-purple-500/5"
    },
    {
      value: "24/7",
      label: "Operational Uptime",
      description: "Continuous automated workflow",
      icon: <Clock className="w-6 h-6 text-blue-400" />,
      gradient: "from-blue-500/20 to-cyan-500/5"
    },
    {
      value: "0%",
      label: "Human Error",
      description: "In repetitive automated tasks",
      icon: <CheckCircle className="w-6 h-6 text-rose-400" />,
      gradient: "from-rose-500/20 to-red-500/5"
    }
  ];

  return (
    <section className="py-12 border-y border-white/5 bg-black/50 backdrop-blur-md">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className={`relative group p-6 rounded-2xl border border-white/5 bg-gradient-to-br ${stat.gradient} hover:border-white/10 transition-all hover:-translate-y-1`}>
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter">
                  {stat.value}
                </div>
                <div className="p-2 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-1">
                  {stat.label}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
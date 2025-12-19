'use client';

import { useState } from 'react';
import { Calculator } from 'lucide-react';

export function RoiCalculator() {
  const [employees, setEmployees] = useState(5);
  const [hoursPerDay, setHoursPerDay] = useState(2);
  const [hourlyRate, setHourlyRate] = useState(25);

  // Formula: (Angajați * Ore * Rată) * 20 zile * 12 luni
  const monthlyLoss = employees * hoursPerDay * hourlyRate * 20;
  const annualLoss = monthlyLoss * 12;

  return (
    <section id="roi-calculator" className="py-24 bg-[#050505] border-y border-white/5 scroll-mt-20">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 mb-4 text-indigo-400">
             <Calculator className="w-6 h-6" />
             <span className="uppercase tracking-widest text-xs font-bold">Cost Analysis</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Automation ROI Calculator</h2>
          <p className="text-gray-400 text-lg">Move the sliders to see how much manual tasks are costing your business.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          {/* --- SLIDERS (Stanga) --- */}
          <div className="space-y-8 p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
            
            {/* Slider 1 */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-gray-300 font-medium">Employees with repetitive tasks</label>
                <span className="text-indigo-400 font-bold text-xl bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">{employees}</span>
              </div>
              <input 
                type="range" min="1" max="50" value={employees} onChange={(e) => setEmployees(Number(e.target.value))} 
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500" 
              />
            </div>

            {/* Slider 2 */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-gray-300 font-medium">Hours wasted / day (per person)</label>
                <span className="text-purple-400 font-bold text-xl bg-purple-500/10 px-3 py-1 rounded-lg border border-purple-500/20">{hoursPerDay}h</span>
              </div>
              <input 
                type="range" min="0.5" max="8" step="0.5" value={hoursPerDay} onChange={(e) => setHoursPerDay(Number(e.target.value))} 
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500" 
              />
            </div>

            {/* Slider 3 */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-gray-300 font-medium">Average Hourly Cost ($)</label>
                <span className="text-emerald-400 font-bold text-xl bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">${hourlyRate}</span>
              </div>
              <input 
                type="range" min="10" max="200" step="5" value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} 
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500" 
              />
            </div>
          </div>

          {/* --- REZULTATE (Dreapta) --- */}
          <div className="relative p-1 rounded-[30px] bg-gradient-to-br from-indigo-500 to-purple-600 shadow-[0_0_60px_-15px_rgba(79,70,229,0.4)]">
            <div className="bg-[#0a0a0a] rounded-[26px] p-8 md:p-12 text-center relative overflow-hidden">
              {/* Background effect inside card */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/10 to-transparent pointer-events-none"></div>
              
              <h3 className="text-gray-400 text-sm uppercase tracking-widest mb-2">Potential Annual Savings</h3>
              <div className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                ${annualLoss.toLocaleString()}
              </div>
              
              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-8">
                <div>
                  <div className="text-gray-500 text-xs uppercase tracking-wide mb-1">Monthly Waste</div>
                  <div className="text-2xl font-bold text-red-400">${monthlyLoss.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs uppercase tracking-wide mb-1">Hours Saved / Year</div>
                  <div className="text-2xl font-bold text-emerald-400">{(employees * hoursPerDay * 20 * 12).toLocaleString()}h</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
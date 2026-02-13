"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { useEffect, useState } from 'react';

const data = [
    { name: 'PENDING', value: 8, color: '#F97316' }, // Orange
    { name: 'ASSIGNED', value: 8, color: '#B45309' }, // Brown
    { name: 'INTERESTED', value: 8, color: '#DC2626' }, // Red
    { name: 'CANCELLED', value: 8, color: '#FDBA74' }, // Light Orange
];

export default function LeadsBarChart() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <div className='flex flex-col'>
            <div className="bg-[#EF4444] text-white text-right px-4 py-1 font-bold text-base uppercase self-end rounded-tl-lg rounded-br-none ml-auto" style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)', paddingLeft: '2rem' }}>
                Pre Booking Leads Status
            </div>
            <div className="bg-white border-[0.33px] border-accent rounded-tl-2xl overflow-hidden flex flex-col h-full shadow-sm">


                <div className="px-6 py-4 flex-1 flex flex-col">
                    {/* Stats Header */}
                    <div className="flex justify-between text-[10px] text-gray-500 font-bold border-b border-gray-200 pb-2 mb-4 uppercase tracking-tighter">
                        <div className="flex flex-col">
                            <span>Total Leads</span>
                            <span className="text-black text-lg leading-none">00</span>
                        </div>
                        <div className="flex flex-col border-l border-gray-300 pl-2">
                            <span>Pending Leads</span>
                            <span className="text-black text-lg leading-none">00</span>
                        </div>
                        <div className="flex flex-col border-l border-gray-300 pl-2">
                            <span>Assigned Leads</span>
                            <span className="text-black text-lg leading-none">00</span>
                        </div>
                        <div className="flex flex-col border-l border-gray-300 pl-2">
                            <span>Intrested Leads</span>
                            <span className="text-black text-lg leading-none">00</span>
                        </div>
                        <div className="flex flex-col border-l border-gray-300 pl-2">
                            <span>Intrested Leads</span>
                            <span className="text-black text-lg leading-none">00</span>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="flex-1 min-h-[250px] w-full relative">
                        {isClient && (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data} barSize={10} margin={{ top: 10, right: 0, left: -30, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 10, fontWeight: 'bold', fill: '#4B5563' }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: '#9CA3AF' }}
                                        domain={[0, 8]}
                                        ticks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
                                    />
                                    <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';

interface LeadsPieChartProps {
    title: string;
    pendingLeads: number;
    assignedLeads: number;
}

export default function LeadsPieChart({ title, pendingLeads, assignedLeads }: LeadsPieChartProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const data = [
        { name: 'Pending Leads', value: pendingLeads, color: '#EF4444' }, // Red
        { name: 'Assigned Leads', value: assignedLeads, color: '#FDBA74' }, // Light Orange
    ];

    return (
        <div className='flex flex-col' >
            <div className="bg-[#EF4444] text-white text-right px-4 py-1 font-bold text-base uppercase self-end rounded-tl-lg rounded-br-none ml-auto" style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 0% 100%)', paddingLeft: '2rem' }}>
                {title}
            </div>

            <div className="border-[0.33px] border-accent rounded-tl-2xl bg-white overflow-hidden flex flex-col h-full shadow-sm relative">
                {/* Red Header Tag */}


                <div className="px-6 py-12 flex-1 flex relative">
                    {/* Stats (Absolute Top Right) */}
                    <div className="absolute top-12 right-6 flex gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                        <div className="flex flex-col text-right">
                            <span>Pending Leads</span>
                            <span className="text-black text-lg leading-none">{pendingLeads.toString().padStart(2, '0')}</span>
                        </div>
                        <div className="flex flex-col text-right border-l border-gray-300 pl-2">
                            <span>Assigned Leads</span>
                            <span className="text-black text-lg leading-none">{assignedLeads.toString().padStart(2, '0')}</span>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="flex-1 min-h-[250px] flex items-center justify-center">
                        {isClient && (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="40%"
                                        cy="50%"
                                        innerRadius={0}
                                        outerRadius={120}
                                        paddingAngle={0}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>

                    {/* Legend */}
                    <div className="absolute bottom-6 right-6 flex flex-col gap-2 text-[10px] font-bold text-gray-500 uppercase">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#EF4444] rounded-sm"></div>
                            <span>Pending Leads</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 bg-[#FDBA74] rounded-sm"></div>
                            <span>Assigned Leads</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

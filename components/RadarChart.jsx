import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function CropRadarChart({ data }) {
    // 转换数据格式适配 Recharts
    const chartData = [
        { subject: '光照', A: data.sunlight, fullMark: 5 },
        { subject: '水分', A: data.water_frequency, fullMark: 5 },
        { subject: '排水', A: data.soil_drainage, fullMark: 5 },
        { subject: '空间', A: data.space, fullMark: 5 },
        { subject: '难度', A: data.difficulty, fullMark: 5 },
    ];

    return (
        <div className="w-full h-64 bg-white/50 dark:bg-neutral-800/50 rounded-xl p-4 backdrop-blur-sm">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                    <Radar
                        name="作物属性"
                        dataKey="A"
                        stroke="#10b981"
                        strokeWidth={2}
                        fill="#34d399"
                        fillOpacity={0.5}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
}

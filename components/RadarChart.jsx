import React from 'react';
import { useTranslations } from 'next-intl';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function CropRadarChart({ data }) {
    const t = useTranslations('radarChart');

    // 转换数据格式适配 Recharts
    const chartData = [
        { subject: t('sunlight'), A: data.sunlight, fullMark: 5 },
        { subject: t('water'), A: data.water_frequency, fullMark: 5 },
        { subject: t('drainage'), A: data.soil_drainage, fullMark: 5 },
        { subject: t('space'), A: data.space, fullMark: 5 },
        { subject: t('difficulty'), A: data.difficulty, fullMark: 5 },
    ];

    return (
        <div className="w-full h-64 bg-white/50 dark:bg-neutral-800/50 rounded-xl p-4 backdrop-blur-sm">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                    <Radar
                        name={t('attributes')}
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

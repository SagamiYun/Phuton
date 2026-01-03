import React, { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Gauge, Droplets, Thermometer } from 'lucide-react';

export default function VPDGauge() {
    const t = useTranslations('vpd');
    const [temp, setTemp] = useState(25);
    const [humidity, setHumidity] = useState(60);

    const vpd = useMemo(() => {
        const svp = 0.61078 * Math.exp((17.27 * temp) / (temp + 237.3));
        const vp = svp * (humidity / 100);
        return (svp - vp).toFixed(2);
    }, [temp, humidity]);

    const getStatus = (value) => {
        const v = parseFloat(value);
        if (v < 0.4) return { text: t('status.danger_low'), color: 'text-blue-600', bg: 'bg-blue-100' };
        if (v < 0.8) return { text: t('status.low'), color: 'text-green-600', bg: 'bg-green-100' };
        if (v < 1.2) return { text: t('status.optimal'), color: 'text-emerald-600', bg: 'bg-emerald-100' };
        if (v < 1.6) return { text: t('status.high'), color: 'text-orange-600', bg: 'bg-orange-100' };
        return { text: t('status.danger_high'), color: 'text-red-600', bg: 'bg-red-100' };
    };

    const status = getStatus(vpd);

    // 计算指针角度 (-90 到 90 度)
    // 假设量程 0 - 2.0 kPa
    const angle = Math.min(Math.max((parseFloat(vpd) / 2.0) * 180 - 90, -90), 90);

    return (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm my-8">
            <div className="flex items-center gap-2 mb-6">
                <Gauge className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-stone-800 dark:text-stone-100">{t('title')}</h2>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* 仪表盘 */}
                <div className="relative w-64 h-32 overflow-hidden">
                    <div className="absolute w-64 h-64 rounded-full border-[20px] border-stone-100 dark:border-stone-800 box-border"
                        style={{
                            background: `conic-gradient(from 270deg, 
                                #3b82f6 0deg 36deg,    /* 0-0.4: Blue */
                                #22c55e 36deg 72deg,   /* 0.4-0.8: Green */
                                #10b981 72deg 108deg,  /* 0.8-1.2: Emerald */
                                #f97316 108deg 144deg, /* 1.2-1.6: Orange */
                                #ef4444 144deg 180deg  /* 1.6+: Red */
                            )`
                        }}
                    >
                        {/* 遮罩，只显示外圈 */}
                        <div className="absolute inset-[20px] bg-white dark:bg-neutral-900 rounded-full"></div>
                    </div>

                    {/* 指针 */}
                    <div
                        className="absolute bottom-0 left-1/2 w-1 h-28 bg-stone-800 dark:bg-stone-200 origin-bottom transition-transform duration-500 ease-out rounded-full"
                        style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
                    ></div>
                    <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-stone-800 dark:bg-stone-200 rounded-full -translate-x-1/2 translate-y-1/2"></div>
                </div>

                {/* 控制区 */}
                <div className="flex-1 w-full space-y-6">
                    <div className="text-center md:text-left">
                        <div className="text-4xl font-bold text-stone-800 dark:text-stone-100 mb-1">{vpd} <span className="text-lg text-stone-400 font-normal">kPa</span></div>
                        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${status.color} ${status.bg}`}>
                            {status.text}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="flex justify-between text-sm font-medium text-stone-600 dark:text-stone-400 mb-2">
                                <span className="flex items-center gap-2"><Thermometer className="w-4 h-4" /> {t('temp')}</span>
                                <span>{temp}°C</span>
                            </label>
                            <input
                                type="range"
                                min="10"
                                max="40"
                                value={temp}
                                onChange={(e) => setTemp(Number(e.target.value))}
                                className="w-full h-2 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-green-600"
                            />
                        </div>

                        <div>
                            <label className="flex justify-between text-sm font-medium text-stone-600 dark:text-stone-400 mb-2">
                                <span className="flex items-center gap-2"><Droplets className="w-4 h-4" /> {t('humidity')}</span>
                                <span>{humidity}%</span>
                            </label>
                            <input
                                type="range"
                                min="20"
                                max="100"
                                value={humidity}
                                onChange={(e) => setHumidity(Number(e.target.value))}
                                className="w-full h-2 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

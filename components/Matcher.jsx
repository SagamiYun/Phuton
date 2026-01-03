import React, { useState } from 'react';
import { crops } from '../data/crops';
import CropCard from './CropCard';
import { Sprout, Sun, Droplets, Ruler } from 'lucide-react';

export default function Matcher() {
    const [step, setStep] = useState(1);
    const [env, setEnv] = useState({
        sunlight: 3,
        space: 2,
        isLazy: false
    });
    const [results, setResults] = useState([]);

    const calculateSuitability = () => {
        const scoredCrops = crops.map(crop => {
            let score = 100;

            // 1. 光照匹配 (权重最大)
            if (crop.requirements.sunlight > env.sunlight) {
                const diff = crop.requirements.sunlight - env.sunlight;
                // 使用配置的权重因子，如果没有则默认 20
                const weight = (crop.weight_profile?.sunlight_weight || 0.2) * 100;
                score -= diff * weight;
            }

            // 2. 空间匹配 (一票否决)
            if (crop.requirements.space > env.space) {
                return { ...crop, score: 0 };
            }

            // 3. 难度调整 (懒人模式)
            if (env.isLazy && crop.requirements.water_frequency > 3) {
                const weight = (crop.weight_profile?.water_weight || 0.2) * 100;
                score -= weight * 2; // 懒人惩罚翻倍
            }

            return { ...crop, score: Math.max(0, score) };
        });

        // 排序并取前 3
        const sorted = scoredCrops
            .filter(c => c.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

        setResults(sorted);
        setStep(2);
    };

    const reset = () => {
        setStep(1);
        setResults([]);
    };

    if (step === 2) {
        return (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-100">为您推荐的作物 🌱</h2>
                    <button onClick={reset} className="text-sm text-stone-500 hover:text-green-600 underline">
                        重新测试
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {results.map(crop => (
                        <CropCard key={crop.id} crop={crop} score={crop.score} />
                    ))}
                </div>
                {results.length === 0 && (
                    <div className="text-center py-10 text-stone-500">
                        哎呀，环境太苛刻了，试着改善一下条件吧？
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 shadow-lg border border-stone-100 dark:border-stone-800 max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-100 mb-2">智能选种向导</h2>
                <p className="text-stone-500">回答 3 个简单问题，找到你的本命植物</p>
            </div>

            <div className="space-y-8">
                {/* Q1: 光照 */}
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                        <Sun className="w-4 h-4" />
                        光照条件
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: '阴暗角落 (<2h)', value: 1 },
                            { label: '半日照 (2-4h)', value: 3 },
                            { label: '全日照 (>6h)', value: 5 }
                        ].map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => setEnv({ ...env, sunlight: opt.value })}
                                className={`p-3 rounded-xl text-sm border transition-all ${env.sunlight === opt.value
                                        ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                        : 'border-stone-200 hover:border-stone-300 dark:border-stone-700'
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Q2: 空间 */}
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                        <Ruler className="w-4 h-4" />
                        种植空间
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: '窗台/桌面', value: 1 },
                            { label: '阳台/露台', value: 3 },
                            { label: '庭院/菜地', value: 5 }
                        ].map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => setEnv({ ...env, space: opt.value })}
                                className={`p-3 rounded-xl text-sm border transition-all ${env.space === opt.value
                                        ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                        : 'border-stone-200 hover:border-stone-300 dark:border-stone-700'
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Q3: 懒人指数 */}
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                        <Droplets className="w-4 h-4" />
                        照料频率
                    </label>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="lazy"
                                checked={!env.isLazy}
                                onChange={() => setEnv({ ...env, isLazy: false })}
                                className="w-4 h-4 text-green-600 focus:ring-green-500"
                            />
                            <span className="text-stone-600 dark:text-stone-400">勤劳园丁 (每天浇水)</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="lazy"
                                checked={env.isLazy}
                                onChange={() => setEnv({ ...env, isLazy: true })}
                                className="w-4 h-4 text-green-600 focus:ring-green-500"
                            />
                            <span className="text-stone-600 dark:text-stone-400">佛系懒人 (想起来才浇)</span>
                        </label>
                    </div>
                </div>

                <button
                    onClick={calculateSuitability}
                    className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-lg shadow-green-200 dark:shadow-none transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    开始匹配 ✨
                </button>
            </div>
        </div>
    );
}

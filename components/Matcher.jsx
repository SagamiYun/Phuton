import React, { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { crops } from '../data/crops';
import CropCard from './CropCard';
import { Sun, Droplets, Ruler, Thermometer } from 'lucide-react';

export default function Matcher() {
    const t = useTranslations('matcher');
    const tCrops = useTranslations('crops');
    const tHardiness = useTranslations('hardiness');
    const locale = useLocale();

    const [step, setStep] = useState(1);
    const [env, setEnv] = useState({
        sunlight: 3,
        space: 2,
        isLazy: false,
        zone: 7  // 默认 Zone 7 温和气候
    });
    const [results, setResults] = useState([]);

    const calculateSuitability = () => {
        const scoredCrops = crops.map(crop => {
            let score = 100;

            if (crop.requirements.sunlight > env.sunlight) {
                const diff = crop.requirements.sunlight - env.sunlight;
                const weight = (crop.weight_profile?.sunlight_weight || 0.2) * 100;
                score -= diff * weight;
            }

            if (crop.requirements.space > env.space) {
                return { ...crop, score: 0 };
            }

            // USDA Hardiness Zone Check
            // 如果是户外种植 (space > 1) 且用户所在区比作物最低耐寒区冷，则不推荐
            if (env.space > 1 && crop.hardiness && env.zone < crop.hardiness.minZone) {
                return { ...crop, score: 0, vetoReason: 'zone_too_cold' };
            }

            if (env.isLazy && crop.requirements.water_frequency > 3) {
                const weight = (crop.weight_profile?.water_weight || 0.2) * 100;
                score -= weight * 2;
            }

            return { ...crop, score: Math.max(0, score) };
        });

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

    const getLocalizedCrop = (crop) => ({
        ...crop,
        name: tCrops(`${crop.id}.name`),
        description: tCrops(`${crop.id}.description`),
        tags: tCrops.raw(`${crop.id}.tags`)
    });

    if (step === 2) {
        return (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-100">{t('recommendations')}</h2>
                    <button onClick={reset} className="text-sm text-stone-500 hover:text-green-600 underline">
                        {t('retest')}
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {results.map(crop => (
                        <CropCard key={crop.id} crop={getLocalizedCrop(crop)} score={crop.score} />
                    ))}
                </div>
                {results.length === 0 && (
                    <div className="text-center py-10 text-stone-500">
                        {t('noResults')}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 shadow-lg border border-stone-100 dark:border-stone-800 max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-100 mb-2">{t('title')}</h2>
                <p className="text-stone-500">{t('subtitle')}</p>
            </div>

            <div className="space-y-8">
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                        <Sun className="w-4 h-4" />
                        {t('sunlight.label')}
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: t('sunlight.low'), value: 1 },
                            { label: t('sunlight.medium'), value: 3 },
                            { label: t('sunlight.high'), value: 5 }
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

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                        <Ruler className="w-4 h-4" />
                        {t('space.label')}
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: t('space.windowsill'), value: 1 },
                            { label: t('space.balcony'), value: 3 },
                            { label: t('space.garden'), value: 5 }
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

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                        <Droplets className="w-4 h-4" />
                        {t('watering.label')}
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
                            <span className="text-stone-600 dark:text-stone-400">{t('watering.diligent')}</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="radio"
                                name="lazy"
                                checked={env.isLazy}
                                onChange={() => setEnv({ ...env, isLazy: true })}
                                className="w-4 h-4 text-green-600 focus:ring-green-500"
                            />
                            <span className="text-stone-600 dark:text-stone-400">{t('watering.lazy')}</span>
                        </label>
                    </div>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                        <Thermometer className="w-4 h-4" />
                        {tHardiness('label')}
                    </label>
                    <select
                        value={env.zone}
                        onChange={(e) => setEnv({ ...env, zone: Number(e.target.value) })}
                        className="w-full p-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-neutral-800 text-stone-700 dark:text-stone-300 focus:ring-2 focus:ring-green-500 outline-none"
                    >
                        <option value={3}>{tHardiness('zone3')}</option>
                        <option value={5}>{tHardiness('zone5')}</option>
                        <option value={7}>{tHardiness('zone7')}</option>
                        <option value={9}>{tHardiness('zone9')}</option>
                    </select>
                </div>

                <button
                    onClick={calculateSuitability}
                    className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-lg shadow-green-200 dark:shadow-none transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    {t('startMatching')}
                </button>
            </div>
        </div>
    );
}

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { crops } from '../data/crops';
import { Plus, X, AlertTriangle, Sprout } from 'lucide-react';

export default function GardenBuilder() {
    const t = useTranslations('companionship');
    const tCrops = useTranslations('crops');
    const [garden, setGarden] = useState([]);
    const [warnings, setWarnings] = useState([]);

    const addToGarden = (cropId) => {
        const crop = crops.find(c => c.id === cropId);
        if (crop) {
            setGarden([...garden, { ...crop, uid: Date.now() }]);
        }
    };

    const removeFromGarden = (uid) => {
        setGarden(garden.filter(item => item.uid !== uid));
    };

    useEffect(() => {
        const newWarnings = [];

        // 简单的双重循环检测冲突
        for (let i = 0; i < garden.length; i++) {
            for (let j = i + 1; j < garden.length; j++) {
                const plant1 = garden[i];
                const plant2 = garden[j];

                // 检查 plant1 是否讨厌 plant2
                if (plant1.companionship?.bad?.includes(plant2.id)) {
                    newWarnings.push({
                        p1: tCrops(`${plant1.id}.name`),
                        p2: tCrops(`${plant2.id}.name`),
                        reason: 'bad'
                    });
                }
                // 检查 plant2 是否讨厌 plant1 (双向检查，防止漏网)
                else if (plant2.companionship?.bad?.includes(plant1.id)) {
                    newWarnings.push({
                        p1: tCrops(`${plant2.id}.name`),
                        p2: tCrops(`${plant1.id}.name`),
                        reason: 'bad'
                    });
                }
            }
        }

        // 去重
        const uniqueWarnings = newWarnings.filter((w, index, self) =>
            index === self.findIndex((t) => (
                (t.p1 === w.p1 && t.p2 === w.p2) || (t.p1 === w.p2 && t.p2 === w.p1)
            ))
        );

        setWarnings(uniqueWarnings);
    }, [garden, tCrops]);

    return (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm my-8">
            <div className="flex items-center gap-2 mb-6">
                <Sprout className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-stone-800 dark:text-stone-100">{t('title')}</h2>
            </div>

            {/* 警告区域 */}
            {warnings.length > 0 && (
                <div className="mb-6 space-y-2">
                    {warnings.map((w, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm animate-in fade-in slide-in-from-top-2">
                            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                            {t('warning', { plant1: w.p1, plant2: w.p2 })}
                        </div>
                    ))}
                </div>
            )}

            {/* 我的花园 */}
            <div className="min-h-[120px] bg-stone-50 dark:bg-stone-950/50 rounded-xl p-4 mb-6 border-2 border-dashed border-stone-200 dark:border-stone-800 flex flex-wrap gap-3 items-center">
                {garden.length === 0 && (
                    <div className="w-full text-center text-stone-400 text-sm">
                        点击下方植物添加到花园，测试它们的相容性
                    </div>
                )}
                {garden.map(plant => (
                    <div key={plant.uid} className="relative group bg-white dark:bg-neutral-800 border border-stone-200 dark:border-stone-700 px-3 py-2 rounded-lg shadow-sm flex items-center gap-2 animate-in zoom-in duration-200">
                        <img src={plant.image} alt={plant.name} className="w-8 h-8 rounded-full object-cover" />
                        <span className="text-sm font-medium text-stone-700 dark:text-stone-300">{tCrops(`${plant.id}.name`)}</span>
                        <button
                            onClick={() => removeFromGarden(plant.uid)}
                            className="absolute -top-2 -right-2 bg-stone-200 dark:bg-stone-700 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-100 hover:text-red-600"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                ))}
            </div>

            {/* 植物选择器 */}
            <div className="flex flex-wrap gap-2">
                {crops.map(crop => (
                    <button
                        key={crop.id}
                        onClick={() => addToGarden(crop.id)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-green-50 hover:text-green-700 dark:hover:bg-green-900/30 dark:hover:text-green-400 transition-colors text-sm text-stone-600 dark:text-stone-400"
                    >
                        <Plus className="w-3 h-3" />
                        {tCrops(`${crop.id}.name`)}
                    </button>
                ))}
            </div>
        </div>
    );
}

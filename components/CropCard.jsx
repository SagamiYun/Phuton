import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export default function CropCard({ crop, score }) {
    const t = useTranslations('cropCard');
    const tPhotoperiod = useTranslations('photoperiod');

    // 光周期检测逻辑
    const currentMonth = new Date().getMonth() + 1;
    const isLongDaySeason = currentMonth >= 4 && currentMonth <= 9; // 4-9月为长日照季节（北半球）

    let photoperiodWarning = null;
    if (crop.photoperiod === 'short-day' && isLongDaySeason) {
        photoperiodWarning = tPhotoperiod('warning');
    } else if (crop.photoperiod === 'long-day' && !isLongDaySeason) {
        photoperiodWarning = tPhotoperiod('warning');
    }

    // 获取光周期显示文本
    const getPhotoperiodLabel = (type) => {
        if (type === 'short-day') return tPhotoperiod('shortDay');
        if (type === 'long-day') return tPhotoperiod('longDay');
        return tPhotoperiod('dayNeutral');
    };

    return (
        <Link href={`/docs/${crop.id}`} className="block group">
            <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-neutral-900 border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="h-48 overflow-hidden relative">
                    <img
                        src={crop.image}
                        alt={crop.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 dark:bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-green-700 dark:text-green-400 shadow-sm">
                        {t('matchScore')} {Math.round(score)}%
                    </div>
                </div>

                <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-stone-800 dark:text-stone-100">{crop.name}</h3>
                        <ArrowRight className="w-5 h-5 text-stone-400 group-hover:text-green-600 transform group-hover:translate-x-1 transition-all" />
                    </div>

                    <p className="text-sm text-stone-500 dark:text-stone-400 line-clamp-2 mb-4">
                        {crop.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-3">
                        {crop.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-xs rounded-md">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="space-y-1">
                        {crop.hardiness && (
                            <div className="flex items-center gap-1 text-xs text-stone-400">
                                <span className="font-medium">USDA Zone:</span>
                                {crop.hardiness.minZone} - {crop.hardiness.maxZone}
                            </div>
                        )}

                        {crop.photoperiod && (
                            <div className="flex items-center gap-1 text-xs text-stone-400">
                                <span className="font-medium">Light:</span>
                                {getPhotoperiodLabel(crop.photoperiod)}
                            </div>
                        )}

                        {photoperiodWarning && (
                            <div className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-2 bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg">
                                {photoperiodWarning}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}

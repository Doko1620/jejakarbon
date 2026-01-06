import { useState } from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import {
    ArrowRight, TrendingDown, DollarSign, Leaf, Clock,
    Award, Zap
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface ComparisonMetrics {
    current: {
        emissions: number;
        costs: number;
        credits: number;
    };
    withJejakarbon: {
        emissions: number;
        costs: number;
        credits: number;
        creditValue: number;
    };
}

type Timeframe = '6months' | '1year' | '2years' | '5years';

const timeframeMultipliers: Record<Timeframe, number> = {
    '6months': 0.5,
    '1year': 1,
    '2years': 2.1, // Slight compound benefit
    '5years': 5.5, // More compound benefit over time
};

function calculateMetrics(baseEmissions: number, timeframe: Timeframe): ComparisonMetrics {
    const multiplier = timeframeMultipliers[timeframe];
    const reductionRate = 0.27; // 27% average reduction
    const costSavingsRate = 0.22; // 22% cost savings
    const baseCosts = baseEmissions * 1400; // RM per tonne approximation

    const currentEmissions = baseEmissions * multiplier;
    const projectedEmissions = baseEmissions * (1 - reductionRate) * multiplier;
    const currentCosts = baseCosts * multiplier;
    const projectedCosts = baseCosts * (1 - costSavingsRate) * multiplier;
    const creditsEarned = Math.floor((currentEmissions - projectedEmissions) * 0.8);
    const creditValue = creditsEarned * 45; // RM 45 per credit

    return {
        current: {
            emissions: Math.round(currentEmissions * 10) / 10,
            costs: Math.round(currentCosts),
            credits: 0,
        },
        withJejakarbon: {
            emissions: Math.round(projectedEmissions * 10) / 10,
            costs: Math.round(projectedCosts),
            credits: creditsEarned,
            creditValue: creditValue,
        },
    };
}

function generateChartData(baseEmissions: number): { name: string; current: number; projected: number }[] {
    const data = [];
    for (let i = 0; i <= 5; i++) {
        const multiplier = i === 0 ? 0 : i + (i * 0.1);
        const currentEmissions = baseEmissions * multiplier;
        const projectedEmissions = baseEmissions * 0.73 * multiplier;
        data.push({
            name: i === 0 ? 'Now' : `Y${i}`,
            current: Math.round(currentEmissions),
            projected: Math.round(projectedEmissions),
        });
    }
    return data;
}

interface BeforeAfterComparisonProps {
    baseEmissions?: number;
}

export default function BeforeAfterComparison({ baseEmissions = 45 }: BeforeAfterComparisonProps) {
    const { t } = useTranslation();
    const [timeframe, setTimeframe] = useState<Timeframe>('1year');
    const metrics = calculateMetrics(baseEmissions, timeframe);
    const chartData = generateChartData(baseEmissions);

    const timeframes: { key: Timeframe; label: string }[] = [
        { key: '6months', label: t('comparison.timeframes.6months') },
        { key: '1year', label: t('comparison.timeframes.1year') },
        { key: '2years', label: t('comparison.timeframes.2years') },
        { key: '5years', label: t('comparison.timeframes.5years') },
    ];

    const emissionsReduction = Math.round((1 - metrics.withJejakarbon.emissions / metrics.current.emissions) * 100);
    const costSavings = metrics.current.costs - metrics.withJejakarbon.costs;
    const netBenefit = costSavings + metrics.withJejakarbon.creditValue;

    return (
        <section id="comparison" className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 mb-4">
                        <Zap className="w-4 h-4 text-emerald-700" />
                        <span className="text-sm font-medium text-emerald-800">{t('comparison.badge')}</span>
                    </div>
                    <h2 className="section-title">{t('comparison.title')}</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">{t('comparison.subtitle')}</p>
                </div>

                {/* Time Slider */}
                <div className="flex justify-center mb-10">
                    <div className="inline-flex bg-white rounded-xl p-1.5 shadow-lg border border-gray-100">
                        {timeframes.map(({ key, label }) => (
                            <button
                                key={key}
                                onClick={() => setTimeframe(key)}
                                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300
                  ${timeframe === key
                                        ? 'bg-emerald-600 text-white shadow-md'
                                        : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50'}`}
                            >
                                <Clock className="w-4 h-4 inline-block mr-1.5 -mt-0.5" />
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Comparison Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {/* Current State */}
                    <div className="card bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                                <TrendingDown className="w-6 h-6 text-orange-600 rotate-180" />
                            </div>
                            <h3 className="text-xl font-serif font-semibold text-gray-800">
                                {t('comparison.current')}
                            </h3>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 bg-white/60 rounded-xl">
                                <div className="text-sm text-gray-500 mb-1">{t('comparison.metrics.emissions')}</div>
                                <div className="text-3xl font-bold text-orange-600">
                                    {metrics.current.emissions} <span className="text-lg font-normal">tonnes CO₂</span>
                                </div>
                            </div>

                            <div className="p-4 bg-white/60 rounded-xl">
                                <div className="text-sm text-gray-500 mb-1">{t('comparison.metrics.costs')}</div>
                                <div className="text-3xl font-bold text-orange-600">
                                    RM {metrics.current.costs.toLocaleString()}
                                </div>
                            </div>

                            <div className="p-4 bg-white/60 rounded-xl">
                                <div className="text-sm text-gray-500 mb-1">{t('comparison.metrics.credits')}</div>
                                <div className="text-3xl font-bold text-gray-400">
                                    0 <span className="text-lg font-normal">credits</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* With Jejakarbon */}
                    <div className="card bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200 relative overflow-hidden">
                        <div className="absolute top-4 right-4">
                            <div className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold">
                                RECOMMENDED
                            </div>
                        </div>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                                <Leaf className="w-6 h-6 text-emerald-600" />
                            </div>
                            <h3 className="text-xl font-serif font-semibold text-gray-800">
                                {t('comparison.withJejakarbon')}
                            </h3>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 bg-white/60 rounded-xl">
                                <div className="flex justify-between items-center">
                                    <div className="text-sm text-gray-500 mb-1">{t('comparison.metrics.emissions')}</div>
                                    <div className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                                        -{emissionsReduction}%
                                    </div>
                                </div>
                                <div className="text-3xl font-bold text-emerald-600">
                                    {metrics.withJejakarbon.emissions} <span className="text-lg font-normal">tonnes CO₂</span>
                                </div>
                            </div>

                            <div className="p-4 bg-white/60 rounded-xl">
                                <div className="flex justify-between items-center">
                                    <div className="text-sm text-gray-500 mb-1">{t('comparison.metrics.costs')}</div>
                                    <div className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                                        -RM {costSavings.toLocaleString()}
                                    </div>
                                </div>
                                <div className="text-3xl font-bold text-emerald-600">
                                    RM {metrics.withJejakarbon.costs.toLocaleString()}
                                </div>
                            </div>

                            <div className="p-4 bg-white/60 rounded-xl">
                                <div className="text-sm text-gray-500 mb-1">{t('comparison.metrics.credits')}</div>
                                <div className="text-3xl font-bold text-emerald-600">
                                    {metrics.withJejakarbon.credits} <span className="text-lg font-normal">= RM {metrics.withJejakarbon.creditValue.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Net Benefit Banner */}
                <div className="card p-6 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white mb-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                                <Award className="w-7 h-7" />
                            </div>
                            <div>
                                <div className="text-emerald-100 text-sm">{t('comparison.metrics.netBenefit')}</div>
                                <div className="text-3xl font-serif font-bold">
                                    RM {netBenefit.toLocaleString()}/{timeframe === '6months' ? '6mo' : timeframe.replace('year', 'yr').replace('years', 'yrs')}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-emerald-100">
                            <span>Cost savings + Carbon credit income</span>
                            <ArrowRight className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* Projection Chart */}
                <div className="card p-8">
                    <h3 className="text-xl font-serif font-semibold text-gray-800 mb-6 flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-emerald-600" />
                        5-Year Savings Projection
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#F97316" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="projectedGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `${v}t`} />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
                                formatter={(value: number, name: string) => [
                                    `${value} tonnes CO₂`,
                                    name === 'current' ? 'Without Jejakarbon' : 'With Jejakarbon'
                                ]}
                            />
                            <Area
                                type="monotone"
                                dataKey="current"
                                stroke="#F97316"
                                strokeWidth={2}
                                fill="url(#currentGradient)"
                            />
                            <Area
                                type="monotone"
                                dataKey="projected"
                                stroke="#059669"
                                strokeWidth={2}
                                fill="url(#projectedGradient)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center gap-8 mt-4">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-orange-500" />
                            <span className="text-sm text-gray-600">Without Jejakarbon</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-600" />
                            <span className="text-sm text-gray-600">With Jejakarbon</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

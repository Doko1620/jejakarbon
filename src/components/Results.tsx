import { useState, useEffect } from 'react';
import {
    BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import {
    TrendingDown, Leaf, Lightbulb, ArrowRight, Award, DollarSign,
    Truck, Sun, Droplet, Sprout, CheckCircle2, PartyPopper, BarChart3, FileDown, Loader2
} from 'lucide-react';
import { CalculationResult, formatNumber } from '../utils/calculations';
import { recommendations } from '../data/sampleData';
import { generatePDFReport } from '../utils/reportGenerator';


interface ResultsProps {
    result: CalculationResult;
    isVisible: boolean;
}

const iconMap: Record<string, React.ElementType> = {
    leaf: Leaf,
    truck: Truck,
    sun: Sun,
    droplet: Droplet,
    sprout: Sprout,
};

function EmissionGauge({ value, max, comparison }: { value: number; max: number; comparison: number }) {
    const [animatedValue, setAnimatedValue] = useState(0);
    const percentage = Math.min((animatedValue / max) * 100, 100);

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedValue(value);
        }, 300);
        return () => clearTimeout(timer);
    }, [value]);

    // SVG arc calculation
    const radius = 80;
    const strokeWidth = 12;
    const circumference = Math.PI * radius;
    const fillLength = (percentage / 100) * circumference;

    return (
        <div className="relative flex flex-col items-center">
            <svg width="200" height="120" className="transform -rotate-180">
                {/* Background arc */}
                <path
                    d={`M 20 100 A ${radius} ${radius} 0 0 1 180 100`}
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                />
                {/* Filled arc */}
                <path
                    d={`M 20 100 A ${radius} ${radius} 0 0 1 180 100`}
                    fill="none"
                    stroke="url(#gaugeGradient)"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference - fillLength}
                    className="transition-all duration-1000 ease-out"
                />
                <defs>
                    <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="50%" stopColor="#059669" />
                        <stop offset="100%" stopColor="#064E3B" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Center value */}
            <div className="absolute bottom-0 text-center">
                <div className="text-4xl font-serif font-bold text-gray-900">
                    {animatedValue.toFixed(1)}
                </div>
                <div className="text-sm text-gray-500">tonnes CO₂e/year</div>
            </div>

            {/* Comparison badge */}
            {comparison !== 0 && (
                <div className={`absolute -top-2 right-0 px-3 py-1 rounded-full text-sm font-medium
          ${comparison > 0
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'}`}
                >
                    {comparison > 0 ? `${comparison}% below` : `${Math.abs(comparison)}% above`} average
                </div>
            )}
        </div>
    );
}

function SuccessCelebration() {
    return (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
            <div className="animate-fade-in flex flex-col items-center gap-4 p-8 rounded-3xl 
        bg-white/95 backdrop-blur-lg shadow-2xl shadow-emerald-500/20 border border-emerald-100">
                <div className="relative">
                    <PartyPopper className="w-16 h-16 text-emerald-500 animate-bounce" />
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-ping" />
                </div>
                <p className="text-xl font-serif font-semibold text-gray-800">
                    Calculation Complete!
                </p>
            </div>
        </div>
    );
}

export default function Results({ result, isVisible }: ResultsProps) {
    const [showCelebration, setShowCelebration] = useState(false);
    const [isGeneratingReport, setIsGeneratingReport] = useState(false);

    const handleDownloadReport = async () => {
        setIsGeneratingReport(true);
        try {
            await generatePDFReport({
                result,
                generatedDate: new Date().toLocaleDateString('en-MY', {
                    year: 'numeric', month: 'long', day: 'numeric'
                }),
            });
        } catch (error) {
            console.error('Failed to generate report:', error);
        } finally {
            setIsGeneratingReport(false);
        }
    };

    useEffect(() => {
        if (isVisible) {
            setShowCelebration(true);
            const timer = setTimeout(() => setShowCelebration(false), 2500);
            return () => clearTimeout(timer);
        }
    }, [isVisible]);

    if (!isVisible) return null;

    const topRecommendations = recommendations.slice(0, 3);

    return (
        <section id="results" className="py-20 bg-emerald-50/30">
            {showCelebration && <SuccessCelebration />}

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 animate-in">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 mb-4">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span className="text-sm font-medium text-emerald-800">Your Results</span>
                    </div>
                    <h2 className="section-title">Your Carbon Footprint Analysis</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">
                        Based on your inputs, here's a comprehensive view of your farm's environmental impact.
                    </p>
                </div>

                {/* Results Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {/* Emissions Gauge */}
                    <div className="card p-8 animate-in animate-delay-100">
                        <h3 className="text-xl font-serif font-semibold text-gray-800 mb-6 flex items-center gap-2">
                            <TrendingDown className="w-5 h-5 text-emerald-600" />
                            Total Emissions
                        </h3>
                        <EmissionGauge
                            value={result.totalEmissions}
                            max={result.industryAverage * 1.5}
                            comparison={result.comparisonPercent}
                        />
                        <p className="text-center text-sm text-gray-500 mt-4">
                            Industry average: {result.industryAverage} tonnes CO₂e/year
                        </p>
                    </div>

                    {/* Emissions Breakdown Chart */}
                    <div className="card p-8 animate-in animate-delay-200">
                        <h3 className="text-xl font-serif font-semibold text-gray-800 mb-6 flex items-center gap-2">
                            <BarChart3 className="w-5 h-5 text-emerald-600" />
                            Emissions Breakdown
                        </h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <RechartsBarChart
                                data={result.breakdown}
                                layout="vertical"
                                margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
                            >
                                <XAxis type="number" tickFormatter={(v) => `${v.toFixed(1)}t`} />
                                <YAxis type="category" dataKey="source" tick={{ fontSize: 12 }} />
                                <Tooltip
                                    formatter={(value: number) => [`${value.toFixed(2)} tonnes`, 'CO₂e']}
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                                    }}
                                />
                                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                                    {result.breakdown.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </RechartsBarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Carbon Credits Card */}
                <div className="card p-8 mb-12 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white animate-in animate-delay-300">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                <Award className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-serif font-semibold">Carbon Credit Potential</h3>
                                <p className="text-emerald-100">Based on your emissions vs industry average</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="text-center">
                                <div className="text-4xl font-serif font-bold">{result.carbonCredits}</div>
                                <div className="text-sm text-emerald-100">Credits/Year</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-serif font-bold flex items-center">
                                    <DollarSign className="w-8 h-8 mr-1" />
                                    {formatNumber(result.creditValue)}
                                </div>
                                <div className="text-sm text-emerald-100">Potential MYR/Year</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Download Report Button */}
                <div className="flex justify-center mb-12">
                    <button
                        onClick={handleDownloadReport}
                        disabled={isGeneratingReport}
                        className="inline-flex items-center gap-3 px-8 py-4 bg-white rounded-2xl 
                            shadow-lg shadow-emerald-500/10 border-2 border-emerald-200 
                            hover:border-emerald-400 hover:shadow-xl transition-all duration-300
                            disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGeneratingReport ? (
                            <Loader2 className="w-5 h-5 text-emerald-600 animate-spin" />
                        ) : (
                            <FileDown className="w-5 h-5 text-emerald-600" />
                        )}
                        <span className="font-semibold text-gray-800">
                            {isGeneratingReport ? 'Generating...' : 'Download Full Report (PDF)'}
                        </span>
                    </button>
                </div>
                {/* AI Recommendations */}
                <div className="animate-in animate-delay-400">
                    <div className="flex items-center gap-2 mb-6">
                        <Lightbulb className="w-6 h-6 text-emerald-600" />
                        <h3 className="text-2xl font-serif font-semibold text-gray-800">
                            AI Recommendations
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {topRecommendations.map((rec, index) => {
                            const Icon = iconMap[rec.icon] || Leaf;
                            return (
                                <div
                                    key={rec.id}
                                    className="card group cursor-pointer hover:border-emerald-200"
                                    style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center
                      group-hover:bg-emerald-200 transition-colors">
                                            <Icon className="w-6 h-6 text-emerald-700" />
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium
                      ${rec.difficulty === 'Easy'
                                                ? 'bg-green-100 text-green-700'
                                                : rec.difficulty === 'Medium'
                                                    ? 'bg-yellow-100 text-yellow-700'
                                                    : 'bg-red-100 text-red-700'}`}
                                        >
                                            {rec.difficulty}
                                        </span>
                                    </div>

                                    <h4 className="text-lg font-semibold text-gray-800 mb-2">{rec.title}</h4>
                                    <p className="text-gray-600 text-sm mb-4">{rec.description}</p>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <div>
                                            <span className="text-2xl font-bold text-emerald-600">
                                                -{rec.potentialSavings}
                                            </span>
                                            <span className="text-sm text-gray-500 ml-1">tonnes/yr</span>
                                        </div>
                                        <div className="flex items-center text-emerald-600 font-medium text-sm group-hover:gap-2 transition-all">
                                            <span>Learn more</span>
                                            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

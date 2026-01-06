import { useState, useEffect } from 'react';
import {
    CheckCircle, Circle, AlertCircle, FileText, Upload,
    ChevronDown, ChevronUp, Shield, Award, TrendingUp
} from 'lucide-react';
import { mspoChecklist } from '../data/sampleData';
import { calculateMSPOScore } from '../utils/calculations';

interface MSPOItem {
    id: number;
    principle: string;
    description: string;
    status: string;
    documents: string[];
    progress: number;
}

function MSPOItem({ item, isExpanded, onToggle }: {
    item: MSPOItem;
    isExpanded: boolean;
    onToggle: () => void;
}) {
    const statusConfig = {
        complete: {
            icon: CheckCircle,
            color: 'text-emerald-500',
            bg: 'bg-emerald-100',
            label: 'Complete'
        },
        'in-progress': {
            icon: Circle,
            color: 'text-yellow-500',
            bg: 'bg-yellow-100',
            label: 'In Progress'
        },
        incomplete: {
            icon: AlertCircle,
            color: 'text-red-500',
            bg: 'bg-red-100',
            label: 'Incomplete'
        },
    };

    const config = statusConfig[item.status as keyof typeof statusConfig] || statusConfig.incomplete;
    const StatusIcon = config.icon;

    return (
        <div className="border border-gray-100 rounded-xl overflow-hidden transition-all duration-200 hover:border-emerald-200">
            <button
                onClick={onToggle}
                className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50/50 transition-colors"
            >
                <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${config.bg}`}>
                        <StatusIcon className={`w-5 h-5 ${config.color}`} />
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">
                            Principle {item.id}: {item.principle}
                        </h4>
                        <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
                        {config.label}
                    </span>
                    {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                </div>
            </button>

            {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-gray-100 bg-gray-50/30">
                    <div className="mt-4">
                        {/* Progress bar */}
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-600">Progress</span>
                            <span className="text-sm font-medium text-gray-800">{item.progress}%</span>
                        </div>
                        <div className="progress-bar">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${item.progress}%` }}
                            />
                        </div>

                        {/* Documents */}
                        <div className="mt-4">
                            <p className="text-sm font-medium text-gray-700 mb-2">Required Documents</p>
                            <div className="flex flex-wrap gap-2">
                                {item.documents.length > 0 ? (
                                    item.documents.map((doc, i) => (
                                        <span
                                            key={i}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg 
                        bg-emerald-100 text-emerald-700 text-sm"
                                        >
                                            <FileText className="w-3.5 h-3.5" />
                                            {doc}
                                        </span>
                                    ))
                                ) : (
                                    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
                    border-2 border-dashed border-gray-300 text-gray-500 text-sm
                    hover:border-emerald-400 hover:text-emerald-600 transition-colors">
                                        <Upload className="w-4 h-4" />
                                        Upload Document
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function MSPOTracker() {
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [score, setScore] = useState(0);

    useEffect(() => {
        const targetScore = calculateMSPOScore(mspoChecklist);
        const interval = setInterval(() => {
            setScore(s => {
                if (s >= targetScore) {
                    clearInterval(interval);
                    return targetScore;
                }
                return s + 1;
            });
        }, 30);
        return () => clearInterval(interval);
    }, []);

    const completedCount = mspoChecklist.filter(item => item.status === 'complete').length;
    const inProgressCount = mspoChecklist.filter(item => item.status === 'in-progress').length;

    return (
        <section id="mspo" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 mb-4">
                        <Shield className="w-4 h-4 text-emerald-700" />
                        <span className="text-sm font-medium text-emerald-800">MSPO Compliance</span>
                    </div>
                    <h2 className="section-title">MSPO Certification Tracker</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">
                        Track your progress towards Malaysian Sustainable Palm Oil (MSPO) certification
                        with our comprehensive compliance monitoring system.
                    </p>
                </div>

                {/* Score Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {/* Overall Score */}
                    <div className="card p-6 bg-gradient-to-br from-emerald-50 to-white">
                        <div className="flex items-center gap-4">
                            <div className="relative w-20 h-20">
                                <svg className="w-20 h-20 transform -rotate-90">
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="35"
                                        fill="none"
                                        stroke="#E5E7EB"
                                        strokeWidth="6"
                                    />
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="35"
                                        fill="none"
                                        stroke="url(#scoreGradient)"
                                        strokeWidth="6"
                                        strokeLinecap="round"
                                        strokeDasharray={220}
                                        strokeDashoffset={220 - (220 * score) / 100}
                                        className="transition-all duration-1000 ease-out"
                                    />
                                    <defs>
                                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#10B981" />
                                            <stop offset="100%" stopColor="#059669" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-bold text-gray-800">{score}%</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Certification Score</h3>
                                <p className="text-sm text-gray-500">Overall compliance progress</p>
                            </div>
                        </div>
                    </div>

                    {/* Completed */}
                    <div className="card p-6 flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center">
                            <Award className="w-7 h-7 text-emerald-600" />
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-gray-800">{completedCount}/7</div>
                            <p className="text-sm text-gray-500">Principles Completed</p>
                        </div>
                    </div>

                    {/* In Progress */}
                    <div className="card p-6 flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-yellow-100 flex items-center justify-center">
                            <TrendingUp className="w-7 h-7 text-yellow-600" />
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-gray-800">{inProgressCount}</div>
                            <p className="text-sm text-gray-500">In Progress</p>
                        </div>
                    </div>
                </div>

                {/* Checklist */}
                <div className="card p-6">
                    <h3 className="text-xl font-serif font-semibold text-gray-800 mb-6">
                        7 MSPO Principles
                    </h3>
                    <div className="space-y-3">
                        {mspoChecklist.map((item) => (
                            <MSPOItem
                                key={item.id}
                                item={item}
                                isExpanded={expandedId === item.id}
                                onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

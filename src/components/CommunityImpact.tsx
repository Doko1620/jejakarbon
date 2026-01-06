import { useState, useEffect, useRef } from 'react';
import {
    Users, TrendingDown, Leaf, TreePine, Car, Award,
    MapPin, Medal, ChevronRight
} from 'lucide-react';
import { communityStats, leaderboardData } from '../data/sampleData';
import { formatNumber } from '../utils/calculations';

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    const startTime = Date.now();

                    const animate = () => {
                        const elapsed = Date.now() - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                        setCount(Math.floor(easeOutQuart * end));

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        }
                    };

                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.1 }
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => observer.disconnect();
    }, [end, duration]);

    return <span ref={countRef}>{formatNumber(count)}</span>;
}

export default function CommunityImpact() {
    const impactStats = [
        {
            icon: Users,
            value: communityStats.totalFarmers,
            label: "Farmers Registered",
            color: "from-blue-500 to-blue-600",
            bg: "bg-blue-100",
        },
        {
            icon: TrendingDown,
            value: communityStats.totalEmissionsReduced,
            label: "Tonnes CO₂ Reduced",
            color: "from-emerald-500 to-emerald-600",
            bg: "bg-emerald-100",
        },
        {
            icon: Leaf,
            value: communityStats.totalCreditsGenerated,
            label: "Carbon Credits Generated",
            color: "from-green-500 to-green-600",
            bg: "bg-green-100",
        },
        {
            icon: Award,
            value: communityStats.totalCreditsValue,
            label: "Total MYR Earned",
            prefix: "RM ",
            color: "from-yellow-500 to-yellow-600",
            bg: "bg-yellow-100",
        },
    ];

    const equivalents = [
        {
            icon: TreePine,
            value: communityStats.treesEquivalent,
            label: "Trees Planted",
            description: "Equivalent CO₂ absorption",
        },
        {
            icon: Car,
            value: communityStats.carsOffRoad,
            label: "Cars Off Road",
            description: "For one year",
        },
    ];

    return (
        <section id="community" className="py-20 bg-gradient-to-b from-white to-emerald-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 mb-4">
                        <Users className="w-4 h-4 text-emerald-700" />
                        <span className="text-sm font-medium text-emerald-800">Community Impact</span>
                    </div>
                    <h2 className="section-title">Together, We're Making a Difference</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">
                        See the collective environmental impact of Malaysian farmers using Jejakarbon
                        to build a more sustainable agricultural future.
                    </p>
                </div>

                {/* Main Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
                    {impactStats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className="card p-6 text-center group hover:scale-105 transition-transform duration-300"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${stat.bg} mx-auto mb-4 
                flex items-center justify-center group-hover:scale-110 transition-transform`}
                            >
                                <stat.icon className={`w-7 h-7 bg-gradient-to-r ${stat.color} bg-clip-text`}
                                    style={{
                                        color: stat.color.includes('emerald') ? '#059669' :
                                            stat.color.includes('blue') ? '#3B82F6' :
                                                stat.color.includes('green') ? '#22C55E' : '#EAB308'
                                    }}
                                />
                            </div>
                            <div className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-1">
                                {stat.prefix || ''}<CountUp end={stat.value} />
                            </div>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Environmental Equivalents */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {equivalents.map((eq) => (
                        <div
                            key={eq.label}
                            className="card p-6 flex items-center gap-6 bg-gradient-to-r from-emerald-50 to-white"
                        >
                            <div className="w-20 h-20 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0">
                                <eq.icon className="w-10 h-10 text-emerald-600" />
                            </div>
                            <div>
                                <div className="text-4xl font-serif font-bold text-gray-900">
                                    <CountUp end={eq.value} />
                                </div>
                                <p className="text-lg font-medium text-gray-700">{eq.label}</p>
                                <p className="text-sm text-gray-500">{eq.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Regional Leaderboard */}
                <div className="card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-serif font-semibold text-gray-800 flex items-center gap-2">
                            <Medal className="w-5 h-5 text-yellow-500" />
                            Regional Leaderboard
                        </h3>
                        <button className="text-emerald-600 font-medium text-sm hover:text-emerald-700 
              inline-flex items-center gap-1">
                            View All <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="space-y-3">
                        {leaderboardData.map((region, index) => (
                            <div
                                key={region.region}
                                className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-emerald-50 
                  transition-colors group"
                            >
                                {/* Rank */}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white
                  ${index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                                        index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-400' :
                                            index === 2 ? 'bg-gradient-to-r from-amber-600 to-amber-700' :
                                                'bg-gray-200 text-gray-600'}`}
                                >
                                    {region.rank}
                                </div>

                                {/* Region Info */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-gray-400" />
                                        <span className="font-semibold text-gray-800">{region.region}</span>
                                    </div>
                                    <p className="text-sm text-gray-500">{formatNumber(region.farmers)} farmers</p>
                                </div>

                                {/* Reduction Bar */}
                                <div className="flex-1 hidden md:block">
                                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-500"
                                            style={{
                                                width: `${(region.reduction / leaderboardData[0].reduction) * 100}%`,
                                                backgroundColor: region.color,
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Reduction Value */}
                                <div className="text-right">
                                    <span className="text-lg font-bold text-emerald-600">
                                        {formatNumber(region.reduction)}
                                    </span>
                                    <p className="text-xs text-gray-500">tonnes CO₂</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

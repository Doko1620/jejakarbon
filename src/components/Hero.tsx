import { useState, useEffect, useRef } from 'react';
import { Leaf, Users, TrendingDown, ArrowDown, Sparkles } from 'lucide-react';
import { communityStats } from '../data/sampleData';
import { formatNumber } from '../utils/calculations';

interface CountUpProps {
    end: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
}

function CountUp({ end, duration = 2000, prefix = '', suffix = '' }: CountUpProps) {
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

    return (
        <span ref={countRef}>
            {prefix}{formatNumber(count)}{suffix}
        </span>
    );
}

interface HeroProps {
    onGetStarted: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const stats = [
        {
            icon: Users,
            value: communityStats.totalFarmers,
            label: "Farmers Registered",
            suffix: "+",
        },
        {
            icon: TrendingDown,
            value: communityStats.totalEmissionsReduced,
            label: "Tonnes CO₂ Reduced",
            suffix: "",
        },
        {
            icon: Leaf,
            value: communityStats.totalCreditsGenerated,
            label: "Carbon Credits Generated",
            suffix: "",
        },
    ];

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-mesh" />

            {/* Animated gradient orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/30 rounded-full blur-3xl animate-pulse-slow" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-emerald-300/20 to-transparent rounded-full" />

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                {/* Badge */}
                <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm 
            shadow-lg shadow-emerald-500/10 mb-8 transition-all duration-700 
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm font-medium text-emerald-800">
                        Empowering Malaysian Farmers
                    </span>
                </div>

                {/* Main heading */}
                <h1
                    className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 mb-6 
            transition-all duration-700 delay-100 leading-tight
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                    Track Your Carbon.
                    <br />
                    <span className="text-gradient">Grow Your Income.</span>
                </h1>

                {/* Subtitle */}
                <p
                    className={`text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 
            transition-all duration-700 delay-200
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                    Measure your farm's carbon footprint, achieve MSPO certification, and earn from
                    carbon credits on the Bursa Carbon Exchange.
                </p>

                {/* CTA Buttons */}
                <div
                    className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 
            transition-all duration-700 delay-300
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                >
                    <button onClick={onGetStarted} className="btn-primary text-lg group">
                        Calculate Your Emissions
                        <ArrowDown className="inline-block ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
                    </button>
                    <button className="btn-secondary text-lg">
                        Learn More
                    </button>
                </div>

                {/* Stats */}
                <div
                    className={`grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto 
            transition-all duration-700 delay-500
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className="card-glow text-center group"
                            style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                        >
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl 
                bg-gradient-to-br from-emerald-100 to-emerald-200 mb-4 
                group-hover:scale-110 transition-transform duration-300"
                            >
                                <stat.icon className="w-6 h-6 text-emerald-700" />
                            </div>
                            <div className="stat-value">
                                <CountUp end={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="stat-label">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
                <div className="w-8 h-12 rounded-full border-2 border-emerald-600/30 flex items-start justify-center p-2">
                    <div className="w-1.5 h-3 bg-emerald-600 rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}

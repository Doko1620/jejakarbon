import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import {
    TrendingUp, TrendingDown, DollarSign, BarChart3,
    ArrowUpRight, Wallet, Clock, ShoppingBag, ExternalLink
} from 'lucide-react';
import { marketData, portfolioData, priceHistory } from '../data/sampleData';
import { formatCurrency, formatNumber } from '../utils/calculations';

export default function CarbonMarket() {
    const priceUp = marketData.priceChange >= 0;

    return (
        <section id="market" className="py-20 bg-gradient-to-b from-emerald-50/30 to-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 mb-4">
                        <BarChart3 className="w-4 h-4 text-emerald-700" />
                        <span className="text-sm font-medium text-emerald-800">BCX Integration</span>
                    </div>
                    <h2 className="section-title">Bursa Carbon Exchange</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">
                        Connect to Malaysia's premier carbon market. Trade your verified carbon credits
                        and track real-time pricing on the BCX platform.
                    </p>
                </div>

                {/* Market Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    {/* Price Card */}
                    <div className="lg:col-span-2 card p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-500">BCX Carbon Credit Price</h3>
                                <div className="flex items-baseline gap-3 mt-1">
                                    <span className="text-4xl font-serif font-bold text-gray-900">
                                        RM {marketData.currentPrice.toFixed(2)}
                                    </span>
                                    <span className={`inline-flex items-center gap-1 text-lg font-semibold
                    ${priceUp ? 'text-emerald-600' : 'text-red-500'}`}
                                    >
                                        {priceUp ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                                        {priceUp ? '+' : ''}{marketData.priceChange.toFixed(2)} ({marketData.priceChangePercent}%)
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-4 text-sm">
                                <div>
                                    <span className="text-gray-500">24h High</span>
                                    <p className="font-semibold text-gray-800">RM {marketData.high24h}</p>
                                </div>
                                <div>
                                    <span className="text-gray-500">24h Low</span>
                                    <p className="font-semibold text-gray-800">RM {marketData.low24h}</p>
                                </div>
                            </div>
                        </div>

                        {/* Price Chart */}
                        <ResponsiveContainer width="100%" height={200}>
                            <AreaChart data={priceHistory} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="date" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                                <Tooltip
                                    formatter={(value: number) => [`RM ${value.toFixed(2)}`, 'Price']}
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="price"
                                    stroke="#059669"
                                    strokeWidth={2}
                                    fill="url(#priceGradient)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Market Stats */}
                    <div className="space-y-4">
                        <div className="card p-5">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                    <BarChart3 className="w-5 h-5 text-blue-600" />
                                </div>
                                <span className="text-gray-600">24h Volume</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">{formatNumber(marketData.volume24h)} credits</p>
                        </div>
                        <div className="card p-5">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                                    <DollarSign className="w-5 h-5 text-purple-600" />
                                </div>
                                <span className="text-gray-600">Market Cap</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">{formatCurrency(marketData.marketCap)}</p>
                        </div>
                    </div>
                </div>

                {/* Portfolio Section */}
                <div className="card p-6 mb-8">
                    <h3 className="text-xl font-serif font-semibold text-gray-800 mb-6 flex items-center gap-2">
                        <Wallet className="w-5 h-5 text-emerald-600" />
                        Your Carbon Credit Portfolio
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="p-4 rounded-xl bg-emerald-50">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-emerald-200 flex items-center justify-center">
                                    <ShoppingBag className="w-4 h-4 text-emerald-700" />
                                </div>
                                <span className="text-sm text-gray-600">Available</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">{portfolioData.availableCredits}</p>
                            <p className="text-sm text-gray-500">Credits</p>
                        </div>

                        <div className="p-4 rounded-xl bg-yellow-50">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-yellow-200 flex items-center justify-center">
                                    <Clock className="w-4 h-4 text-yellow-700" />
                                </div>
                                <span className="text-sm text-gray-600">Pending</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">{portfolioData.pendingCredits}</p>
                            <p className="text-sm text-gray-500">Credits</p>
                        </div>

                        <div className="p-4 rounded-xl bg-blue-50">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-blue-200 flex items-center justify-center">
                                    <TrendingUp className="w-4 h-4 text-blue-700" />
                                </div>
                                <span className="text-sm text-gray-600">Sold</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">{portfolioData.soldCredits}</p>
                            <p className="text-sm text-gray-500">Credits</p>
                        </div>

                        <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-50">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-emerald-300 flex items-center justify-center">
                                    <DollarSign className="w-4 h-4 text-emerald-800" />
                                </div>
                                <span className="text-sm text-gray-600">Total Earnings</span>
                            </div>
                            <p className="text-2xl font-bold text-emerald-700">{formatCurrency(portfolioData.totalEarnings)}</p>
                            <p className="text-sm text-gray-500">MYR</p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="btn-primary inline-flex items-center justify-center gap-2">
                        <ShoppingBag className="w-5 h-5" />
                        List Credits for Sale
                    </button>
                    <button className="btn-secondary inline-flex items-center justify-center gap-2">
                        <ExternalLink className="w-5 h-5" />
                        View BCX Marketplace
                    </button>
                </div>
            </div>
        </section>
    );
}

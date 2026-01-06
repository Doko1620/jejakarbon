import { useState } from 'react';
import { Calculator, Sparkles, RefreshCw, Loader2 } from 'lucide-react';
import { fertilizerFactors } from '../data/sampleData';
import { CalculatorInputs } from '../utils/calculations';

interface CarbonCalculatorProps {
    onCalculate: (inputs: CalculatorInputs) => void;
    isCalculating: boolean;
}

export default function CarbonCalculator({ onCalculate, isCalculating }: CarbonCalculatorProps) {
    const [inputs, setInputs] = useState<CalculatorInputs>({
        landSize: 0,
        fertilizerType: 'NPK',
        fuelUsage: 0,
        waterUsage: 0,
        energyUsage: 0,
    });

    const handleInputChange = (field: keyof CalculatorInputs, value: string | number) => {
        setInputs(prev => ({
            ...prev,
            [field]: typeof value === 'string' && field !== 'fertilizerType' ? parseFloat(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCalculate(inputs);
    };

    const fillSampleData = () => {
        // Randomize sample farmer data within realistic ranges
        const fertilizerTypes = ['Urea', 'NPK', 'Organic', 'None'];
        const randomFertilizer = fertilizerTypes[Math.floor(Math.random() * fertilizerTypes.length)];

        setInputs({
            landSize: Math.round((10 + Math.random() * 90) * 10) / 10, // 10-100 hectares
            fertilizerType: randomFertilizer,
            fuelUsage: Math.round(50 + Math.random() * 300), // 50-350 liters/month
            waterUsage: Math.round(500 + Math.random() * 4000), // 500-4500 m³/month
            energyUsage: Math.round(100 + Math.random() * 800), // 100-900 kWh/month
        });
    };


    const resetForm = () => {
        setInputs({
            landSize: 0,
            fertilizerType: 'NPK',
            fuelUsage: 0,
            waterUsage: 0,
            energyUsage: 0,
        });
    };

    return (
        <section id="calculator" className="py-20 bg-gradient-to-b from-white to-emerald-50/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 mb-4">
                        <Calculator className="w-4 h-4 text-emerald-700" />
                        <span className="text-sm font-medium text-emerald-800">Carbon Calculator</span>
                    </div>
                    <h2 className="section-title">Calculate Your Farm's Carbon Footprint</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">
                        Enter your farm details below to get an accurate assessment of your carbon emissions
                        and discover opportunities for carbon credits.
                    </p>
                </div>

                {/* Calculator Card */}
                <div className="card p-8">
                    {/* Quick Actions */}
                    <div className="flex flex-wrap gap-3 mb-8">
                        <button
                            type="button"
                            onClick={fillSampleData}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white 
                font-medium text-sm hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/20"
                        >
                            <Sparkles className="w-4 h-4" />
                            Try Sample Farmer
                        </button>
                        <button
                            type="button"
                            onClick={resetForm}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 text-gray-700 
                font-medium text-sm hover:bg-gray-200 transition-colors"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Reset
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Land Size */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Land Size (Hectares)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.1"
                                    value={inputs.landSize || ''}
                                    onChange={(e) => handleInputChange('landSize', e.target.value)}
                                    placeholder="e.g., 25"
                                    className="input-field"
                                    required
                                />
                                <p className="text-xs text-gray-500">Total cultivated area</p>
                            </div>

                            {/* Fertilizer Type */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Fertilizer Type
                                </label>
                                <select
                                    value={inputs.fertilizerType}
                                    onChange={(e) => handleInputChange('fertilizerType', e.target.value)}
                                    className="input-field"
                                >
                                    {Object.keys(fertilizerFactors).map((type) => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                                <p className="text-xs text-gray-500">Primary fertilizer used</p>
                            </div>

                            {/* Fuel Usage */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Fuel Usage (Liters/Month)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={inputs.fuelUsage || ''}
                                    onChange={(e) => handleInputChange('fuelUsage', e.target.value)}
                                    placeholder="e.g., 180"
                                    className="input-field"
                                    required
                                />
                                <p className="text-xs text-gray-500">Diesel for machinery & transport</p>
                            </div>

                            {/* Energy Usage */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Energy Usage (kWh/Month)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={inputs.energyUsage || ''}
                                    onChange={(e) => handleInputChange('energyUsage', e.target.value)}
                                    placeholder="e.g., 450"
                                    className="input-field"
                                    required
                                />
                                <p className="text-xs text-gray-500">Electricity consumption</p>
                            </div>

                            {/* Water Usage */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Water Usage (m³/Month)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={inputs.waterUsage || ''}
                                    onChange={(e) => handleInputChange('waterUsage', e.target.value)}
                                    placeholder="e.g., 2500"
                                    className="input-field"
                                    required
                                />
                                <p className="text-xs text-gray-500">Total irrigation water used</p>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isCalculating || inputs.landSize <= 0}
                            className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed 
                disabled:transform-none flex items-center justify-center gap-3"
                        >
                            {isCalculating ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Calculating...
                                </>
                            ) : (
                                <>
                                    <Calculator className="w-5 h-5" />
                                    Calculate My Carbon Footprint
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

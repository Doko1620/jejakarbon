import { fertilizerFactors, emissionCategories } from '../data/sampleData';

export interface CalculatorInputs {
    landSize: number;
    fertilizerType: string;
    fuelUsage: number;
    waterUsage: number;
    energyUsage: number;
}

export interface EmissionResult {
    source: string;
    value: number;
    percentage: number;
    color: string;
}

export interface CalculationResult {
    totalEmissions: number;
    breakdown: EmissionResult[];
    industryAverage: number;
    carbonCredits: number;
    creditValue: number;
    comparisonPercent: number;
}

// Calculate total CO2 emissions based on inputs
export function calculateEmissions(inputs: CalculatorInputs): CalculationResult {
    const { landSize, fertilizerType, fuelUsage, waterUsage, energyUsage } = inputs;

    // Emission calculations (tonnes CO2e)
    const landEmissions = landSize * 0.8; // 0.8 tonnes CO2e per hectare
    const fertilizerEmissions = (landSize * 50 * (fertilizerFactors[fertilizerType] || 0)) / 1000;
    const fuelEmissions = (fuelUsage * 12 * 2.68) / 1000; // 2.68 kg CO2 per liter diesel
    const energyEmissions = (energyUsage * 12 * 0.78) / 1000; // 0.78 kg CO2 per kWh (Malaysia grid)
    const waterEmissions = (waterUsage * 12 * 0.0003) / 1000; // minimal water processing emissions

    const totalEmissions = landEmissions + fertilizerEmissions + fuelEmissions + energyEmissions + waterEmissions;

    // Calculate breakdown with percentages
    const rawBreakdown = [
        { source: "Land Use", value: landEmissions, color: emissionCategories[0].color },
        { source: "Fertilizer", value: fertilizerEmissions, color: emissionCategories[1].color },
        { source: "Fuel", value: fuelEmissions, color: emissionCategories[2].color },
        { source: "Energy", value: energyEmissions, color: emissionCategories[3].color },
        { source: "Water", value: waterEmissions, color: emissionCategories[4].color },
    ];

    const breakdown: EmissionResult[] = rawBreakdown.map(item => ({
        ...item,
        percentage: totalEmissions > 0 ? (item.value / totalEmissions) * 100 : 0,
    }));

    // Industry average: 1.5 tonnes CO2e per hectare
    const industryAverage = landSize * 1.5;

    // Carbon credit potential (if below industry average)
    const reduction = Math.max(0, industryAverage - totalEmissions);
    const carbonCredits = Math.floor(reduction);
    const creditValue = carbonCredits * 45; // RM 45 per credit

    // Comparison percentage
    const comparisonPercent = industryAverage > 0
        ? ((industryAverage - totalEmissions) / industryAverage) * 100
        : 0;

    return {
        totalEmissions: Math.round(totalEmissions * 100) / 100,
        breakdown,
        industryAverage: Math.round(industryAverage * 100) / 100,
        carbonCredits,
        creditValue,
        comparisonPercent: Math.round(comparisonPercent),
    };
}

// Calculate MSPO compliance score
export function calculateMSPOScore(checklist: { progress: number }[]): number {
    const totalProgress = checklist.reduce((sum, item) => sum + item.progress, 0);
    return Math.round(totalProgress / checklist.length);
}

// Format currency (MYR)
export function formatCurrency(value: number): string {
    return new Intl.NumberFormat('ms-MY', {
        style: 'currency',
        currency: 'MYR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
}

// Format number with commas
export function formatNumber(value: number): string {
    return new Intl.NumberFormat('en-MY').format(value);
}

// Animate counting up
export function useCountUp(end: number, duration: number = 2000): number {
    const startTime = Date.now();
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);

    return Math.floor(easeOutQuart * end);
}

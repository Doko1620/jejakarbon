// Sample Malaysian farmer data
export const sampleFarmer = {
    name: "Ahmad bin Hassan",
    location: "Perak, Malaysia",
    farmName: "Ladang Hijau Sejahtera",
    landSize: 25,
    cropType: "Palm Oil",
    fertilizerType: "NPK",
    fuelUsage: 180,
    waterUsage: 2500,
    energyUsage: 450,
};

// Fertilizer emission factors (kg CO2e per kg fertilizer)
export const fertilizerFactors: Record<string, number> = {
    "Urea": 5.8,
    "NPK": 4.2,
    "Organic": 0.8,
    "None": 0,
};

// Community aggregate stats
export const communityStats = {
    totalFarmers: 2847,
    totalLandArea: 45230,
    totalEmissionsTracked: 128450,
    totalEmissionsReduced: 15420,
    totalCreditsGenerated: 8930,
    totalCreditsValue: 401850,
    treesEquivalent: 245600,
    carsOffRoad: 3340,
};

// Regional leaderboard data
export const leaderboardData = [
    { rank: 1, region: "Perak", farmers: 542, reduction: 3250, color: "#059669" },
    { rank: 2, region: "Johor", farmers: 487, reduction: 2890, color: "#10B981" },
    { rank: 3, region: "Sabah", farmers: 423, reduction: 2650, color: "#34D399" },
    { rank: 4, region: "Pahang", farmers: 398, reduction: 2340, color: "#6EE7B7" },
    { rank: 5, region: "Sarawak", farmers: 356, reduction: 2100, color: "#A7F3D0" },
];

// BCX Market data
export const marketData = {
    currentPrice: 45.0,
    priceChange: 2.8,
    priceChangePercent: 6.6,
    high24h: 46.5,
    low24h: 43.2,
    volume24h: 12450,
    marketCap: 5600000,
};

// User portfolio (sample)
export const portfolioData = {
    availableCredits: 42,
    pendingCredits: 18,
    soldCredits: 156,
    totalEarnings: 7020,
    avgPrice: 45.0,
};

// Price history for chart
export const priceHistory = [
    { date: "Jan", price: 38 },
    { date: "Feb", price: 40 },
    { date: "Mar", price: 42 },
    { date: "Apr", price: 39 },
    { date: "May", price: 41 },
    { date: "Jun", price: 44 },
    { date: "Jul", price: 43 },
    { date: "Aug", price: 45 },
    { date: "Sep", price: 47 },
    { date: "Oct", price: 44 },
    { date: "Nov", price: 46 },
    { date: "Dec", price: 45 },
];

// AI Recommendations
export const recommendations = [
    {
        id: 1,
        category: "Fertilizer",
        title: "Switch to Organic Fertilizer",
        description: "Replace NPK with certified organic compost for 30% emission reduction.",
        potentialSavings: 2.4,
        roi: 24,
        difficulty: "Medium",
        icon: "leaf",
    },
    {
        id: 2,
        category: "Transport",
        title: "Optimize Harvest Routes",
        description: "Use GPS route optimization to reduce fuel consumption by 18%.",
        potentialSavings: 1.8,
        roi: 32,
        difficulty: "Easy",
        icon: "truck",
    },
    {
        id: 3,
        category: "Energy",
        title: "Install Solar Panels",
        description: "Cover 40% of energy needs with rooftop solar installation.",
        potentialSavings: 3.2,
        roi: 156,
        difficulty: "Hard",
        icon: "sun",
    },
    {
        id: 4,
        category: "Water",
        title: "Drip Irrigation System",
        description: "Reduce water usage by 40% while maintaining crop yields.",
        potentialSavings: 1.2,
        roi: 48,
        difficulty: "Medium",
        icon: "droplet",
    },
    {
        id: 5,
        category: "Practice",
        title: "Cover Cropping",
        description: "Plant cover crops between seasons to improve soil carbon sequestration.",
        potentialSavings: 2.8,
        roi: 18,
        difficulty: "Easy",
        icon: "sprout",
    },
];

// MSPO Compliance data
export const mspoChecklist = [
    {
        id: 1,
        principle: "Management Commitment",
        description: "Sustainability policy and management plan",
        status: "complete",
        documents: ["Policy Document", "Management Plan"],
        progress: 100,
    },
    {
        id: 2,
        principle: "Transparency",
        description: "Public disclosure of sustainability information",
        status: "complete",
        documents: ["Annual Report", "Stakeholder Minutes"],
        progress: 100,
    },
    {
        id: 3,
        principle: "Compliance with Legal Requirements",
        description: "Operating licenses and land titles",
        status: "in-progress",
        documents: ["Land Title", "Business License"],
        progress: 75,
    },
    {
        id: 4,
        principle: "Social Responsibility",
        description: "Workers' rights and community relations",
        status: "in-progress",
        documents: ["Employment Records"],
        progress: 60,
    },
    {
        id: 5,
        principle: "Environment & Natural Resources",
        description: "Environmental impact assessments",
        status: "incomplete",
        documents: [],
        progress: 25,
    },
    {
        id: 6,
        principle: "Best Practices",
        description: "Good agricultural practices implementation",
        status: "in-progress",
        documents: ["GAP Certificate"],
        progress: 50,
    },
    {
        id: 7,
        principle: "Development of New Plantings",
        description: "New planting procedures and impact assessment",
        status: "complete",
        documents: ["EIA Report", "Planting Plan"],
        progress: 100,
    },
];

// Emissions breakdown categories
export const emissionCategories = [
    { name: "Land Use", factor: 0.8, color: "#064E3B" },
    { name: "Fertilizer", factor: 0.6, color: "#059669" },
    { name: "Fuel", factor: 0.5, color: "#10B981" },
    { name: "Energy", factor: 0.25, color: "#34D399" },
    { name: "Water", factor: 0.15, color: "#6EE7B7" },
];

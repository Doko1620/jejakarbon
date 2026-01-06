import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import CarbonCalculator from './components/CarbonCalculator';
import Results from './components/Results';
import BeforeAfterComparison from './components/BeforeAfterComparison';
import SuccessStories from './components/SuccessStories';
import MSPOTracker from './components/MSPOTracker';
import CarbonMarket from './components/CarbonMarket';
import CommunityImpact from './components/CommunityImpact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { CalculatorInputs, calculateEmissions, CalculationResult } from './utils/calculations';

function App() {
    const [result, setResult] = useState<CalculationResult | null>(null);
    const [isCalculating, setIsCalculating] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const handleCalculate = async (inputs: CalculatorInputs) => {
        setIsCalculating(true);

        // Simulate API call delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1500));

        const calculationResult = calculateEmissions(inputs);
        setResult(calculationResult);
        setIsCalculating(false);
        setShowResults(true);

        // Scroll to results
        setTimeout(() => {
            const resultsSection = document.getElementById('results');
            if (resultsSection) {
                resultsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const handleGetStarted = () => {
        const calculatorSection = document.getElementById('calculator');
        if (calculatorSection) {
            calculatorSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <main>
                <Hero onGetStarted={handleGetStarted} />
                <CarbonCalculator onCalculate={handleCalculate} isCalculating={isCalculating} />
                {result && <Results result={result} isVisible={showResults} />}
                <BeforeAfterComparison baseEmissions={result?.totalEmissions || 45} />
                <SuccessStories />
                <MSPOTracker />
                <CarbonMarket />
                <CommunityImpact />
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
}

export default App;

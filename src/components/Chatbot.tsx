import { useState, useRef, useEffect } from 'react';
import {
    MessageCircle, X, Send, Bot, User, Loader2, Leaf,
    Calculator, Shield, TrendingUp, Users, Sparkles
} from 'lucide-react';

interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

// Simulated AI responses for demo
const knowledgeBase: Record<string, string> = {
    'carbon': 'Jejakarbon helps Malaysian farmers calculate their carbon footprint by measuring emissions from land use, fertilizers, fuel, energy, and water consumption. The calculator uses industry-standard emission factors to provide accurate CO₂e estimates.',

    'calculator': 'Our AI-powered Carbon Calculator takes into account:\n• Land size (hectares)\n• Fertilizer type and usage\n• Fuel consumption for machinery\n• Energy usage (electricity)\n• Water consumption\n\nThe result shows your total emissions compared to industry averages.',

    'credit': 'Carbon credits represent verified reductions in greenhouse gas emissions. If your farm emits less than the industry average, you can earn carbon credits. Each credit equals 1 tonne of CO₂ avoided. Current BCX price is around RM 45 per credit.',

    'mspo': 'MSPO (Malaysian Sustainable Palm Oil) certification has 7 principles:\n1. Management Commitment\n2. Transparency\n3. Legal Compliance\n4. Social Responsibility\n5. Environment & Natural Resources\n6. Best Practices\n7. Development of New Plantings\n\nOur tracker helps you monitor compliance and prepare for certification.',

    'bcx': 'The Bursa Carbon Exchange (BCX) is Malaysia\'s premier carbon market platform. Through Jejakarbon, you can:\n• Track real-time carbon credit prices\n• Manage your credit portfolio\n• List credits for sale\n• View transaction history\n\nCurrent market price: RM 45/credit.',

    'recommendation': 'Our AI provides personalized recommendations to reduce emissions:\n• Switch to organic fertilizers (30% reduction)\n• Optimize harvest routes (18% fuel savings)\n• Install solar panels\n• Implement drip irrigation\n• Practice cover cropping\n\nEach recommendation includes ROI calculations.',

    'farmer': 'Jejakarbon currently serves over 2,847 Malaysian farmers who have collectively:\n• Tracked 128,450 tonnes of emissions\n• Reduced 15,420 tonnes CO₂\n• Generated 8,930 carbon credits\n• Earned over RM 400,000\n\nPerak leads with 542 farmers!',

    'price': 'Current carbon credit pricing on BCX:\n• Current Price: RM 45.00\n• 24h Change: +RM 2.80 (+6.6%)\n• 24h High: RM 46.50\n• 24h Low: RM 43.20\n• 24h Volume: 12,450 credits',

    'start': 'To get started with Jejakarbon:\n1. Calculate your carbon footprint using our Calculator\n2. Review your emissions breakdown and AI recommendations\n3. Track your MSPO compliance progress\n4. Connect to BCX to trade carbon credits\n\nClick "Try Sample Farmer" to see a demo!',

    'help': 'I can help you with:\n• 🧮 Carbon Calculator - How to measure emissions\n• 📜 MSPO Certification - Compliance tracking\n• 💹 BCX Market - Carbon credit trading\n• 💡 Recommendations - Reducing emissions\n• 👥 Community - Farmer statistics\n\nJust ask any question!',
};

function findAnswer(query: string): string {
    const lowerQuery = query.toLowerCase();

    // Check for keyword matches
    for (const [key, value] of Object.entries(knowledgeBase)) {
        if (lowerQuery.includes(key)) {
            return value;
        }
    }

    // Additional specific queries
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
        return 'Hello! 👋 Welcome to Jejakarbon. I\'m your AI assistant for sustainable farming. How can I help you today?\n\nYou can ask me about:\n• Carbon calculator\n• MSPO certification\n• Carbon credits & BCX\n• Emission reduction tips';
    }

    if (lowerQuery.includes('how') && lowerQuery.includes('work')) {
        return 'Jejakarbon works in 4 simple steps:\n\n1️⃣ **Calculate** - Enter your farm data\n2️⃣ **Analyze** - View emissions breakdown\n3️⃣ **Improve** - Follow AI recommendations\n4️⃣ **Earn** - Trade carbon credits on BCX\n\nWant me to explain any step in detail?';
    }

    if (lowerQuery.includes('reduce') || lowerQuery.includes('emission')) {
        return knowledgeBase['recommendation'];
    }

    if (lowerQuery.includes('money') || lowerQuery.includes('earn')) {
        return 'You can earn money through carbon credits! If your farm operates below industry emission averages, you earn credits that can be sold on BCX.\n\n**Example:**\nA 25-hectare farm saving 17 tonnes CO₂/year can earn approximately RM 765/year at current prices (RM 45/credit).';
    }

    // Default response
    return 'That\'s a great question! 🌱 While I don\'t have specific information on that, I can help you with:\n\n• **Carbon Calculator** - Measure your emissions\n• **MSPO Tracker** - Certification progress\n• **BCX Market** - Trading carbon credits\n• **AI Recommendations** - Reduce your footprint\n\nWhat would you like to know more about?';
}

const suggestedQuestions = [
    { icon: Calculator, text: 'How does the calculator work?' },
    { icon: Shield, text: 'What is MSPO certification?' },
    { icon: TrendingUp, text: 'How do carbon credits work?' },
    { icon: Users, text: 'Community impact stats' },
];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 0,
            role: 'assistant',
            content: 'Hello! 👋 I\'m your Jejakarbon AI assistant. Ask me anything about carbon tracking, MSPO certification, or carbon credits!',
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (text?: string) => {
        const messageText = text || input.trim();
        if (!messageText) return;

        // Add user message
        const userMessage: Message = {
            id: Date.now(),
            role: 'user',
            content: messageText,
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI thinking
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));

        // Get AI response
        const aiResponse = findAnswer(messageText);
        const assistantMessage: Message = {
            id: Date.now() + 1,
            role: 'assistant',
            content: aiResponse,
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, assistantMessage]);
        setIsTyping(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* Floating Chat Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full 
          bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-2xl 
          shadow-emerald-500/30 flex items-center justify-center 
          hover:scale-110 transition-all duration-300 group
          ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
            >
                <MessageCircle className="w-7 h-7" />
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 
          flex items-center justify-center text-xs font-bold animate-pulse">
                    1
                </span>
                <div className="absolute right-full mr-3 px-3 py-2 bg-gray-900 text-white text-sm 
          rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Ask AI Assistant
                </div>
            </button>

            {/* Chat Window */}
            <div className={`fixed bottom-6 right-6 z-50 w-[400px] h-[600px] max-w-[calc(100vw-2rem)] 
        max-h-[calc(100vh-6rem)] bg-white rounded-2xl shadow-2xl overflow-hidden 
        flex flex-col transform transition-all duration-300 origin-bottom-right
        ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                            <Leaf className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Jejakarbon AI</h3>
                            <p className="text-xs text-emerald-100 flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                Always online
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex items-start gap-2 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0
                  ${message.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700'}`}
                                >
                                    {message.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                </div>
                                <div className={`px-4 py-3 rounded-2xl 
                  ${message.role === 'user'
                                        ? 'bg-emerald-600 text-white rounded-br-md'
                                        : 'bg-white shadow-md rounded-bl-md border border-gray-100'}`}
                                >
                                    <p className={`text-sm whitespace-pre-line ${message.role === 'user' ? '' : 'text-gray-700'}`}>
                                        {message.content}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex items-start gap-2">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                                <Bot className="w-4 h-4 text-emerald-700" />
                            </div>
                            <div className="px-4 py-3 rounded-2xl bg-white shadow-md rounded-bl-md border border-gray-100">
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Suggested Questions */}
                {messages.length <= 2 && (
                    <div className="px-4 py-3 border-t border-gray-100 bg-white">
                        <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            Suggested questions
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {suggestedQuestions.map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(q.text)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full 
                    bg-emerald-50 text-emerald-700 text-xs font-medium 
                    hover:bg-emerald-100 transition-colors"
                                >
                                    <q.icon className="w-3 h-3" />
                                    {q.text}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Input */}
                <div className="p-4 border-t border-gray-100 bg-white">
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ask anything about Jejakarbon..."
                            className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-sm 
                focus:outline-none focus:ring-2 focus:ring-emerald-500/20 
                focus:bg-white border border-transparent focus:border-emerald-200
                transition-all"
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={!input.trim() || isTyping}
                            className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center 
                justify-center hover:bg-emerald-700 transition-colors 
                disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isTyping ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <Send className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

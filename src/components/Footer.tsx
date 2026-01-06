import { Leaf, Mail, Phone, MapPin, Github, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gradient-to-b from-emerald-900 to-emerald-950 text-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center">
                                <Leaf className="w-6 h-6 text-emerald-400" />
                            </div>
                            <span className="text-xl font-serif font-bold">Jejakarbon</span>
                        </div>
                        <p className="text-emerald-200 text-sm mb-6">
                            Empowering Malaysian farmers to combat climate change through
                            sustainable agriculture and carbon credit trading.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-9 h-9 rounded-lg bg-emerald-800 hover:bg-emerald-700 
                flex items-center justify-center transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-lg bg-emerald-800 hover:bg-emerald-700 
                flex items-center justify-center transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-lg bg-emerald-800 hover:bg-emerald-700 
                flex items-center justify-center transition-colors">
                                <Github className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Platform</h4>
                        <ul className="space-y-3 text-emerald-200 text-sm">
                            <li><a href="#calculator" className="hover:text-white transition-colors">Carbon Calculator</a></li>
                            <li><a href="#mspo" className="hover:text-white transition-colors">MSPO Tracker</a></li>
                            <li><a href="#market" className="hover:text-white transition-colors">Carbon Market</a></li>
                            <li><a href="#community" className="hover:text-white transition-colors">Community</a></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-semibold mb-4">Resources</h4>
                        <ul className="space-y-3 text-emerald-200 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-3 text-emerald-200 text-sm">
                            <li className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-emerald-400" />
                                <a href="mailto:hello@jejakarbon.my" className="hover:text-white transition-colors">
                                    hello@jejakarbon.my
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-emerald-400" />
                                <a href="tel:+60312345678" className="hover:text-white transition-colors">
                                    +603 1234 5678
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5" />
                                <span>Kuala Lumpur, Malaysia</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-emerald-800 flex flex-col md:flex-row 
          items-center justify-between gap-4 text-sm text-emerald-300">
                    <p>© {currentYear} Jejakarbon. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

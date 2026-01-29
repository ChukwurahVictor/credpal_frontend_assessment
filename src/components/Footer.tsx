import { Twitter } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import { enifLogo } from '../constants/images';

const Footer = () => {
    const solutions = [
        'Conversational AI',
        'Automation',
        'Sales Pilot',
        'Trust Guide',
    ];

    const industries = [
        'Financial Technology',
        'E-Commerce',
        'Travel and Hospitality',
        'Education',
    ];

    return (
        <footer className="bg-gradient-to-r from-[#280689] to-[#371B86] text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <img src={enifLogo} alt="Enif" className="w-8 h-8" />
                            <span className="text-white text-xl font-semibold">enif</span>
                        </div>
                    </div>

                    {/* Solutions */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Solutions</h4>
                        <ul className="space-y-3">
                            {solutions.map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="text-white/70 hover:text-white transition-colors text-sm"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Industries */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Industries</h4>
                        <ul className="space-y-3">
                            {industries.map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="text-white/70 hover:text-white transition-colors text-sm"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col gap-3 items-start">
                        <button
                            className="bg-[#04FFFF] text-gray-900 font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2.5"
                            style={{
                                width: '160px',
                                height: '56px',
                                borderRadius: '32px',
                                paddingTop: '12px',
                                paddingRight: '16px',
                                paddingBottom: '12px',
                                paddingLeft: '16px'
                            }}
                        >
                            Get Started
                        </button>
                        <button
                            className="border border-white text-white font-medium text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2.5"
                            style={{
                                width: '160px',
                                height: '56px',
                                borderRadius: '32px',
                                borderWidth: '1.5px',
                                paddingTop: '12px',
                                paddingRight: '16px',
                                paddingBottom: '12px',
                                paddingLeft: '16px'
                            }}
                        >
                            Request Demo
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-[#1a0a4a] border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/60 text-sm">© 2023 Enif</p>
                    <div className="flex items-center gap-3">
                        <a
                            href="#"
                            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            aria-label="Twitter"
                        >
                            <Twitter className="w-5 h-5 text-gray-800" fill="currentColor" />
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedinIn className="w-5 h-5 text-gray-800" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

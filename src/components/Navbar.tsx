import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { enifLogo } from '../constants/images';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { label: 'Conversational AI', href: '#' },
        { label: 'Automation', href: '#' },
        { label: 'Sales Pilot', href: '#' },
        { label: 'Trust Guide', href: '#' },
    ];

    return (
        <nav className="bg-gradient-to-r from-[#280689] to-[#371B86] px-6 py-4 relative">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img src={enifLogo} alt="Enif" className="w-8 h-8" />
                    <span className="text-white text-xl font-semibold">enif</span>
                </div>

                {/* Desktop Navigation Links */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-white/90 hover:text-white text-sm font-medium transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA Buttons */}
                <div className="hidden md:flex items-center gap-3">
                    <button className="btn-outline text-sm">Request Demo</button>
                    <button className="btn-primary text-sm py-2">Get Started</button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-[#371B86] border-t border-white/10 z-50">
                    <div className="px-6 py-4 space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="block text-white/90 hover:text-white text-sm font-medium transition-colors py-2"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                            <button className="btn-outline text-sm w-full">Request Demo</button>
                            <button className="btn-primary text-sm py-2 w-full">Get Started</button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

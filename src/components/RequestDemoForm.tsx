import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FormData {
    firstName: string;
    lastName: string;
    jobTitle: string;
    companyName: string;
    email: string;
    country: string;
    phoneNumber: string;
    companyWebsite: string;
    processingVolume: string;
    hearAbout: string;
    description: string;
}

const countries = [
    { code: 'NG', name: 'Nigeria', flag: '🇳🇬', dialCode: '+234' },
    { code: 'US', name: 'United States', flag: '🇺🇸', dialCode: '+1' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', dialCode: '+44' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪', dialCode: '+49' },
    { code: 'FR', name: 'France', flag: '🇫🇷', dialCode: '+33' },
    { code: 'CA', name: 'Canada', flag: '🇨🇦', dialCode: '+1' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺', dialCode: '+61' },
    { code: 'IN', name: 'India', flag: '🇮🇳', dialCode: '+91' },
    { code: 'ZA', name: 'South Africa', flag: '🇿🇦', dialCode: '+27' },
    { code: 'GH', name: 'Ghana', flag: '🇬🇭', dialCode: '+233' },
];

const hearAboutOptions = [
    'Google Search',
    'Social Media',
    'Friend/Colleague',
    'Conference/Event',
    'Blog/Article',
    'Other',
];

const RequestDemoForm = () => {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        jobTitle: '',
        companyName: '',
        email: '',
        country: '',
        phoneNumber: '',
        companyWebsite: '',
        processingVolume: '',
        hearAbout: '',
        description: '',
    });

    const [selectedCountryCode, setSelectedCountryCode] = useState('NG');
    const [showCountryDropdown, setShowCountryDropdown] = useState(false);

    const selectedCountry = countries.find((c) => c.code === selectedCountryCode);

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Handle form submission
    };

    return (
        <section className="py-16 px-6 bg-white">
            <div className="max-w-xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* First Name & Last Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                        />
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="input-field"
                            required
                        />
                    </div>

                    {/* Job Title */}
                    <input
                        type="text"
                        name="jobTitle"
                        placeholder="Job Title"
                        value={formData.jobTitle}
                        onChange={handleInputChange}
                        className="input-field"
                    />

                    {/* Company Name */}
                    <input
                        type="text"
                        name="companyName"
                        placeholder="Company Name"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="input-field"
                    />

                    {/* Email Address */}
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                    />

                    {/* Country */}
                    <div className="relative">
                        <select
                            name="country"
                            value={formData.country}
                            onChange={handleInputChange}
                            className="input-field appearance-none cursor-pointer"
                        >
                            <option value="">Country</option>
                            {countries.map((country) => (
                                <option key={country.code} value={country.code}>
                                    {country.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>

                    {/* Phone Number with Country Code */}
                    <div className="flex gap-2">
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                                className="input-field w-24 flex items-center justify-center gap-1 text-lg"
                            >
                                <span>{selectedCountry?.flag}</span>
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                            </button>

                            {showCountryDropdown && (
                                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10 max-h-48 overflow-y-auto">
                                    {countries.map((country) => (
                                        <button
                                            key={country.code}
                                            type="button"
                                            onClick={() => {
                                                setSelectedCountryCode(country.code);
                                                setShowCountryDropdown(false);
                                            }}
                                            className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm"
                                        >
                                            <span>{country.flag}</span>
                                            <span>{country.dialCode}</span>
                                            <span className="text-gray-500">{country.name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <input
                            type="tel"
                            name="phoneNumber"
                            placeholder="Enter Phone Number"
                            value={formData.phoneNumber}
                            onChange={handleInputChange}
                            className="input-field flex-1"
                        />
                    </div>

                    {/* Company Website */}
                    <input
                        type="url"
                        name="companyWebsite"
                        placeholder="Company Website"
                        value={formData.companyWebsite}
                        onChange={handleInputChange}
                        className="input-field"
                    />

                    {/* Processing Volume */}
                    <input
                        type="text"
                        name="processingVolume"
                        placeholder="Current Monthly Processing Volume (USD)"
                        value={formData.processingVolume}
                        onChange={handleInputChange}
                        className="input-field"
                    />

                    {/* How did you hear about Enif */}
                    <div className="relative">
                        <select
                            name="hearAbout"
                            value={formData.hearAbout}
                            onChange={handleInputChange}
                            className="input-field appearance-none cursor-pointer"
                        >
                            <option value="">How did you hear about Enif</option>
                            {hearAboutOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    </div>

                    {/* Description */}
                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={4}
                        className="input-field resize-none"
                    />

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full btn-primary py-4 text-base mt-6"
                    >
                        Request Demo
                    </button>
                </form>
            </div>
        </section>
    );
};

export default RequestDemoForm;

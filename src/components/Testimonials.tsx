import { useState } from 'react';
import { credpalLogoText, credpalLogo } from '../constants/images';

const testimonials = [
    {
        logo: credpalLogoText,
        quote: {
            before:
                "To improve their operations, CredPal turned to Enif. By using Enif's AI and automation capabilities, CredPal was able to efficiently handle a high volume of customer inquiries, improve customer satisfaction, and drive growth for their business.",
            bold: " With Enif's help, CredPal was able to increase conversions",
            after:
                ' while reducing cost and stay ahead of the competition by proactively addressing customer needs based on data-driven insights',
        },
        author: 'Credpal',
        role: 'Head of Operations',
    },
];

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const testimonial = testimonials[activeIndex];

    return (
        <section className="pt-40 pb-20 px-6 bg-white">
            <div className="max-w-4xl mx-auto text-center">
                {/* Company Logo */}
                <div className="mb-8">
                    <img src={testimonial.logo} alt="CredPal" className="h-10 mx-auto" />
                </div>

                {/* Quote */}
                <blockquote
                    className="text-gray-600 mb-8 text-center font-normal"
                    style={{ fontSize: '18px', lineHeight: '60px' }}
                >
                    {testimonial.quote.before}
                    <strong
                        className="text-gray-900 font-bold"
                        style={{ fontSize: '22px', lineHeight: '60px' }}
                    >
                        {testimonial.quote.bold}
                    </strong>
                    {testimonial.quote.after}
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center gap-3">
                    <img src={credpalLogo} alt="CredPal" className="w-10 h-10" />
                    <div className="text-left">
                        <p className="font-semibold text-gray-900">{testimonial.author}</p>
                        <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    </div>
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center gap-2 mt-8">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors duration-200 ${index === activeIndex ? 'bg-[#4F46E5]' : 'bg-gray-300'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                    <button className="w-3 h-3 rounded-full bg-gray-300" />
                    <button className="w-3 h-3 rounded-full bg-gray-300" />
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

import { checkIcon } from '../constants/images';

const HeroSection = () => {
    const features = [
        'Conventional AI',
        'Hyper-connectivity',
        'Advanced Analytics',
    ];

    return (
        <section className="bg-gradient-to-r from-[#280689] to-[#371B86] py-16 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <p className="text-white/80 text-sm tracking-widest uppercase mb-4">
                    Request Demo
                </p>

                <h1 className="text-white text-4xl md:text-5xl font-bold mb-6">
                    We'd love to hear from you
                </h1>
                <p className="text-white/80 text-base mb-8">
                    Contact us, and we will promptly respond with real-time solutions utilizing:
                </p>

                <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                    {features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                            <img src={checkIcon} alt="check" className="w-5 h-5" />
                            <span className="text-white font-medium text-sm">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

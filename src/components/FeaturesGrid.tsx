import { featuredIcon } from '../constants/images';

const features = [
    {
        title: 'Escalations',
        description: 'Automate issue resolution and ensure timely escalations for quick resolution.',
    },
    {
        title: 'Deflection',
        description: 'Reduce support costs and improve customer satisfaction with self-service deflection.',
    },
    {
        title: 'Integrations',
        description: 'Seamlessly integrate Enif with various apps and channels for enhanced automation.',
    },
    {
        title: 'Analytics',
        description: 'Gain valuable insights into customer behavior with advanced analytics.',
    },
    {
        title: 'SLA tracking',
        description: "Track and meet SLAs with Enif's automated tracking and alerting.",
    },
    {
        title: 'Lead generation',
        description: 'Generate new leads and upsell existing customers with conversational AI.',
    },
    {
        title: 'Sentiment analysis',
        description: 'Analyze customer feedback to improve customer satisfaction and loyalty.',
    },
    {
        title: 'Custom workflows',
        description: 'Design workflows that meet your specific business needs for optimized efficiency.',
    },
    {
        title: 'Product development',
        description: 'Automate product development tasks for faster time-to-market.',
    },
];

const FeaturesGrid = () => {
    return (
        <section className="py-20 px-6 bg-[#F6F8FC]">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Experiment at Scale
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Unlock new possibilities across all teams.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-200 flex flex-col gap-3 max-w-[405px] min-h-[200px] md:min-h-[260px] mx-auto w-full"
                        >
                            <img
                                src={featuredIcon}
                                alt={feature.title}
                                className="w-14 h-14"
                            />
                            <h3 className="text-lg font-semibold text-gray-900">
                                {feature.title}
                            </h3>
                            {feature.description && (
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;

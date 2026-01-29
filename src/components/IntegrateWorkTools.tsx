import { integrateBg, zoomLogo, googleLogo, slackLogo, mailchimpLogo, dropboxLogo, salesforceLogo } from '../constants/images';
import {
    SiZendesk,
    SiEvernote,
    SiShopify,
} from 'react-icons/si';

const IntegrateWorkTools = () => {
    return (
        <section
            className="relative overflow-hidden"
            style={{
                backgroundImage: `url(${integrateBg})`,
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                minHeight: '700px',
                marginTop: '100px'
            }}
        >
            <div className="relative max-w-6xl mx-auto px-6 pt-48 pb-16">
                <div className="relative h-72 md:h-80">
                    <div className="absolute left-0 md:left-4 top-8 w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl shadow-lg flex items-center justify-center">
                        <img src={zoomLogo} alt="Zoom" className="w-12 h-12 md:w-14 md:h-14" />
                    </div>
                    <div className="absolute left-20 md:left-36 top-16 w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl shadow-lg flex items-center justify-center">
                        <SiZendesk className="w-8 h-8 md:w-10 md:h-10" style={{ color: '#03363D' }} />
                    </div>

                    <div className="absolute left-[30%] top-4">
                        <SiEvernote className="w-10 h-10 md:w-12 md:h-12" style={{ color: '#00A82D' }} />
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl shadow-lg flex items-center justify-center">
                        <img src={googleLogo} alt="Google" className="w-12 h-12 md:w-14 md:h-14" />
                    </div>

                    <div className="absolute right-[20%] top-6 w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl shadow-lg flex items-center justify-center">
                        <img src={dropboxLogo} alt="Dropbox" className="w-12 h-12 md:w-14 md:h-14" />
                    </div>

                    <div className="absolute left-12 md:left-24 top-40">
                        <img src={mailchimpLogo} alt="Mailchimp" className="w-12 h-12 md:w-14 md:h-14" />
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 top-36">
                        <img src={slackLogo} alt="Slack" className="w-12 h-12 md:w-14 md:h-14" />
                    </div>
                    <div className="absolute right-24 md:right-36 top-40">
                        <img src={salesforceLogo} alt="Salesforce" className="w-16 h-10 md:w-20 md:h-12" />
                    </div>

                    <div className="absolute right-0 md:right-4 top-20 w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl shadow-lg flex items-center justify-center">
                        <SiShopify className="w-8 h-8 md:w-10 md:h-10" style={{ color: '#96BF48' }} />
                    </div>
                </div>
            </div>

            <div className="text-center pb-24 px-6 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    Integrate Top Work Tools
                </h2>
                <p className="text-gray-600 max-w-4xl mx-auto leading-relaxed">
                    Create smooth workflow across multiple channels to boost productivity and drive collaboration among teams. Enjoy real-time insights on workflow performance and identify bottlenecks.
                </p>
            </div>
        </section>
    );
};

export default IntegrateWorkTools;

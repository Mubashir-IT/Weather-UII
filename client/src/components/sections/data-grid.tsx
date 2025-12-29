import { Button } from "@/components/ui/button";
import { ArrowRight, Wind, Sun, ArrowDown, Cloud, CloudRain, Thermometer } from "lucide-react";
import skyscraperImage from "@assets/generated_images/modern_skyscraper_detail.png";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CONTENT = {
  "daily-info": {
    icon: <Cloud className="w-16 h-16 text-slate-400" />,
    title: "Stay prepared for upcoming weather with accurate daily weather data.",
    tag: "/daily data"
  },
  "hourly-tracker": {
    icon: <Thermometer className="w-16 h-16 text-slate-400" />,
    title: "Track temperature fluctuations hour by hour for precise planning.",
    tag: "/hourly tracker"
  },
  "weather-warnings": {
    icon: <CloudRain className="w-16 h-16 text-slate-400" />,
    title: "Receive real-time alerts for severe weather conditions in your area.",
    tag: "/warnings"
  }
};

export function DataGrid() {
  const [activeTab, setActiveTab] = useState<keyof typeof CONTENT>("daily-info");

  return (
    <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Big Visual Card */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[600px] rounded-[3rem] overflow-hidden group shadow-2xl"
            >
                <img src={skyscraperImage} alt="Skyscraper" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                
                {/* Overlay UI Elements */}
                <div className="absolute inset-0 p-10 flex flex-col justify-between">
                     <motion.div 
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        className="self-end bg-white/20 backdrop-blur-xl rounded-3xl p-6 text-white w-56 border border-white/30 shadow-xl"
                     >
                        <div className="flex justify-between items-start mb-2">
                             <span className="text-sm font-medium">UV Index</span>
                             <Sun className="w-5 h-5 text-yellow-300" />
                        </div>
                        <div className="text-5xl font-bold mb-1 tracking-tighter">2</div>
                        <div className="text-xs font-medium opacity-80 uppercase tracking-wider">Low for today</div>
                        <div className="mt-4 bg-white/20 h-1 rounded-full overflow-hidden">
                            <div className="bg-yellow-300 w-1/5 h-full" />
                        </div>
                     </motion.div>

                     <motion.div 
                        initial={{ y: -20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        className="self-start bg-white/20 backdrop-blur-xl rounded-3xl p-6 text-white w-56 border border-white/30 shadow-xl"
                     >
                         <div className="flex justify-between items-start mb-2">
                             <span className="text-sm font-medium">Wind</span>
                             <Wind className="w-5 h-5" />
                        </div>
                        <div className="text-4xl font-bold mb-1 tracking-tighter">5.4 <span className="text-lg font-normal opacity-70">km/h</span></div>
                        <div className="text-xs font-medium opacity-80 uppercase tracking-wider">North-West</div>
                     </motion.div>
                </div>
                
                <div className="absolute bottom-8 left-10 text-white text-sm font-bold flex items-center gap-3 bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                    <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
                    NYC, United States
                </div>
            </motion.div>

            {/* Right Column: Content & Interactive Tabs */}
            <div className="flex flex-col justify-center">
                <div className="flex flex-wrap gap-3 mb-16">
                    {Object.keys(CONTENT).map((tab) => (
                        <button 
                            key={tab}
                            onClick={() => setActiveTab(tab as keyof typeof CONTENT)}
                            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border-2 cursor-pointer ${
                                activeTab === tab 
                                ? 'bg-black text-white border-black shadow-lg scale-105' 
                                : 'bg-transparent text-gray-400 border-gray-100 hover:border-gray-200 hover:text-gray-600'
                            }`}
                        >
                            {tab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div 
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-10"
                    >
                         <div className="w-24 h-24 rounded-3xl border-2 border-gray-100 flex items-center justify-center bg-gray-50 shadow-inner">
                            {CONTENT[activeTab].icon}
                         </div>
                         
                         <div className="space-y-4">
                            <span className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">{CONTENT[activeTab].tag}</span>
                            <h3 className="text-4xl md:text-5xl font-display text-gray-900 leading-[1.1] font-medium">
                                {CONTENT[activeTab].title}
                            </h3>
                         </div>

                         <div>
                            <Button className="rounded-full px-10 py-7 bg-white text-black border-2 border-gray-100 hover:bg-gray-50 shadow-xl text-base font-bold group">
                                read more 
                                <div className="ml-4 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                    <ArrowRight className="w-4 h-4" />
                                </div>
                            </Button>
                         </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    </section>
  );
}

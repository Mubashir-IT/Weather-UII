import { Button } from "@/components/ui/button";
import { ArrowRight, Wind, Sun, ArrowDown } from "lucide-react";
import skyscraperImage from "@assets/generated_images/modern_skyscraper_detail.png";
import { motion } from "framer-motion";

export function DataGrid() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Column: Big Visual Card */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[600px] rounded-[2.5rem] overflow-hidden group"
            >
                <img src={skyscraperImage} alt="Skyscraper" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                
                {/* Overlay UI Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full p-8 flex flex-col justify-between">
                     <div className="self-end bg-white/30 backdrop-blur-md rounded-2xl p-6 text-white w-48 border border-white/40">
                        <div className="flex justify-between items-start mb-2">
                             <span className="text-sm font-medium">UV Index</span>
                             <Sun className="w-5 h-5 text-yellow-300" />
                        </div>
                        <div className="text-4xl font-bold mb-1">2</div>
                        <div className="text-xs opacity-80">Low for today</div>
                        <ArrowDown className="w-4 h-4 mt-2" />
                     </div>

                     <div className="self-start mt-auto bg-white/30 backdrop-blur-md rounded-2xl p-6 text-white w-48 border border-white/40">
                         <div className="flex justify-between items-start mb-2">
                             <span className="text-sm font-medium">Wind</span>
                             <Wind className="w-5 h-5" />
                        </div>
                        <div className="text-3xl font-bold mb-1">5.4 <span className="text-lg font-normal">km/h</span></div>
                     </div>
                </div>
                
                <div className="absolute bottom-6 left-6 text-white text-sm font-medium flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                    NYC, United States
                </div>
            </motion.div>

            {/* Right Column: Content & List */}
            <div className="flex flex-col justify-center p-8">
                <div className="flex gap-4 mb-12 overflow-x-auto pb-4 no-scrollbar">
                    {["daily-info", "hourly-tracker", "weather-warnings"].map((tag, i) => (
                        <span key={i} className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap border ${i === 0 ? 'bg-black text-white border-black' : 'bg-transparent text-gray-400 border-gray-200'}`}>
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="space-y-8 max-w-md">
                     <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center mx-auto md:mx-0">
                        <span className="text-2xl">☁</span>
                     </div>
                     
                     <div className="text-center md:text-left">
                        <span className="text-sm text-gray-400 uppercase tracking-widest">/daily data</span>
                        <h3 className="text-3xl md:text-4xl font-display text-gray-900 mt-4 leading-snug">
                            Stay prepared for upcoming weather with accurate daily weather data.
                        </h3>
                     </div>

                     <div className="flex justify-center md:justify-start">
                        <Button className="rounded-full px-8 py-6 bg-white text-black border border-gray-200 hover:bg-gray-50 shadow-sm text-sm font-bold">
                            read more <div className="ml-2 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center">→</div>
                        </Button>
                     </div>
                </div>
            </div>
        </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowUpRight, Cloud, Wind, Thermometer, Sun } from "lucide-react";
import phoneImage from "@assets/generated_images/hand_holding_phone_with_weather_app.png";
import { motion } from "framer-motion";

export function AppShowcase() {
  const orbits = [
    { icon: <Cloud className="w-5 h-5" />, angle: 0, label: "Cloud Coverage" },
    { icon: <Wind className="w-5 h-5" />, angle: 72, label: "Wind Speed" },
    { icon: <Thermometer className="w-5 h-5" />, angle: 144, label: "Real Feel" },
    { icon: <Sun className="w-5 h-5" />, angle: 216, label: "UV Forecast" },
    { icon: <Cloud className="w-5 h-5" />, angle: 288, label: "Humidity" },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center mb-24">
             <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">wx.app(tm)</span>
             <h2 className="text-5xl md:text-7xl font-display text-gray-900 mt-6 font-medium leading-[1.1]">
                 Weather <span className="inline-block border-2 border-gray-200 rounded-full px-5 py-1 text-3xl align-middle mx-1 bg-white shadow-sm">☁</span> forecast<br />
                 in your pocket <span className="inline-block bg-blue-500 rounded-full w-10 h-10 align-middle shadow-lg" />
             </h2>
        </div>

        <div className="relative max-w-6xl mx-auto min-h-[700px] flex items-center justify-center">
            {/* Interactive Orbiting Elements */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
                 {/* Main Orbit Path */}
                 <div className="absolute w-[500px] h-[500px] md:w-[650px] md:h-[650px] border-2 border-dashed border-gray-200 rounded-full" />
                 
                 {/* Rotating Orbit Group */}
                 <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute w-[500px] h-[500px] md:w-[650px] md:h-[650px]"
                 >
                    {orbits.map((item, i) => (
                        <div 
                            key={i}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                            style={{ 
                                transform: `rotate(${item.angle}deg) translateX(${window.innerWidth < 768 ? '250px' : '325px'})` 
                            }}
                        >
                            <motion.div 
                                animate={{ rotate: -360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                className="bg-white p-4 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center gap-2 group hover:scale-110 transition-transform cursor-pointer"
                            >
                                <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    {item.icon}
                                </div>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{item.label}</span>
                            </motion.div>
                        </div>
                    ))}
                 </motion.div>
            </div>

            {/* Central Phone Mockup */}
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                className="relative z-10 w-[300px] md:w-[380px] rounded-[3.5rem] p-4 overflow-hidden bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)]"
            >
                 <div className="rounded-[2.8rem] overflow-hidden bg-slate-100 aspect-[9/19.5] relative">
                    <img src={phoneImage} alt="App Interface" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 flex flex-col items-center justify-center text-white p-8">
                        <div className="mb-auto mt-4 text-center">
                            <p className="text-xs font-bold tracking-[0.2em] uppercase opacity-70">New York</p>
                            <h4 className="text-xl font-medium">Clear Sky</h4>
                        </div>
                        <h3 className="text-8xl font-display font-bold tracking-tighter mb-2 drop-shadow-2xl">10°</h3>
                        <p className="text-2xl font-medium mb-12 opacity-90">It's Getting Cold ❄</p>
                        <div className="mt-auto mb-8 w-full bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                            <div className="flex justify-between items-center text-xs font-bold">
                                <span>UV INDEX</span>
                                <span className="text-yellow-300">LOW</span>
                            </div>
                        </div>
                    </div>
                 </div>
            </motion.div>
        </div>

        <div className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 px-6 max-w-7xl mx-auto border-t border-gray-200 pt-16">
            <div className="flex items-center gap-6">
                 <div className="flex -space-x-4">
                    <div className="w-14 h-14 rounded-full bg-black border-4 border-white shadow-lg flex items-center justify-center text-white"><ArrowUpRight className="w-6 h-6" /></div>
                    <div className="w-14 h-14 rounded-full bg-gray-200 border-4 border-white shadow-lg" />
                 </div>
                 <div className="text-sm font-medium text-gray-500 max-w-[240px] leading-relaxed">
                     Get <span className="text-black font-bold">skysavvy</span> for an all in one weather assistant right on your device.
                 </div>
            </div>
            
            <div className="flex gap-4">
                <Button variant="outline" className="rounded-full px-8 py-6 font-bold border-2">App Store</Button>
                <Button variant="outline" className="rounded-full px-8 py-6 font-bold border-2">Play Store</Button>
            </div>
        </div>
    </section>
  );
}

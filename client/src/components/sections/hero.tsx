import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/skyscrapers_looking_up_at_blue_sky.png";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-900 text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="NYC Skyscrapers" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-white/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tight leading-[1.1] mb-8 drop-shadow-lg">
            Precise <span className="inline-block animate-pulse text-yellow-300">☀</span> weather,<br />
            precisely for you.
          </h1>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex justify-center"
          >
            <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-white/20 backdrop-blur-md hover:bg-white/30 border border-white/40 text-white group">
              Lets start
              <div className="ml-3 bg-white text-black rounded-full p-1 group-hover:translate-x-1 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </div>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements / Overlay UI at bottom */}
      <div className="absolute bottom-10 left-6 z-20 hidden md:flex items-center gap-4 bg-white rounded-full p-2 pr-6 shadow-2xl max-w-sm">
        <div className="flex -space-x-2">
            <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-black font-bold text-xs">+</div>
            <div className="w-10 h-10 rounded-full bg-black border-2 border-white flex items-center justify-center text-white font-bold text-xs">⬇</div>
        </div>
        <div className="text-xs text-black font-medium leading-tight">
          Get skysavvy app assistant right on your device.
        </div>
      </div>
      
      <div className="absolute bottom-10 right-6 z-20 hidden md:block">
          <div className="bg-white/90 backdrop-blur rounded-full px-4 py-2 text-xs font-bold text-black border border-white/20 shadow-lg cursor-pointer hover:scale-105 transition-transform">
              skysavvyglobal.com ↗
          </div>
      </div>
    </div>
  );
}

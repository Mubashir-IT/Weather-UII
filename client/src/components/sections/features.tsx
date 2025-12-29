import { Button } from "@/components/ui/button";
import { ArrowRight, CloudRain, Sun, Wind, Umbrella, Droplets } from "lucide-react";
import cyclistImage from "@assets/generated_images/cyclist_in_city.png";
import phoneImage from "@assets/generated_images/hand_holding_phone_with_weather_app.png";
import skyscraperDetail from "@assets/generated_images/modern_skyscraper_detail.png";
import { motion } from "framer-motion";

export function Features() {
  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">about</span>
          <h2 className="text-4xl md:text-6xl font-display text-gray-900 leading-tight">
            Don't guess <span className="inline-block align-middle w-12 h-12 bg-gray-200 rounded-full mx-1" /> the<br />
            weather!
          </h2>
          <p className="max-w-md mx-auto text-gray-500 mt-6">
            Rely on Clima for your crucial weather forecasts for your location and across the world.
          </p>
          <div className="flex justify-center mt-8">
            <Button variant="outline" className="rounded-full px-6 border-gray-300 hover:bg-gray-100">
              Explore benefits <div className="ml-2 w-6 h-6 bg-black text-white rounded-full flex items-center justify-center">→</div>
            </Button>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
          
          {/* Card 1: Text & Dark */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-3 bg-black text-white rounded-3xl p-8 flex flex-col justify-between h-[300px] md:h-auto"
          >
            <div className="flex gap-2">
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">12</span>
                <span className="bg-white/20 px-2 py-1 rounded-full text-xs">16</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-display leading-tight">Daily morning & evening weather outlooks.</h3>
            </div>
          </motion.div>

          {/* Card 2: Phone Image */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-3 relative rounded-3xl overflow-hidden h-[300px] md:h-auto group"
          >
            <img src={phoneImage} alt="App Preview" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
                <p className="font-medium">Get The App</p>
            </div>
          </motion.div>

          {/* Card 3: Cyclist - Small Square */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-3 md:col-start-7 md:row-span-1 relative rounded-3xl overflow-hidden bg-gray-200 h-[300px] md:h-auto"
          >
             <img src={cyclistImage} alt="Lifestyle" className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
          </motion.div>

          {/* Card 4: Weather Details */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-3 md:col-start-10 md:row-span-1 bg-slate-400/30 backdrop-blur-sm rounded-3xl p-6 flex flex-col justify-center items-center text-center h-[300px] md:h-auto"
          >
             <CloudRain className="w-12 h-12 text-slate-700 mb-4" />
             <p className="text-sm font-medium text-slate-700">Live weather updates right on your lock screen.</p>
          </motion.div>

          {/* Card 5: Skyscraper Large - Spans multiple cols if needed, putting it at bottom right of grid logic */}
           <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-6 md:col-start-7 md:row-start-2 relative rounded-3xl overflow-hidden h-[300px] md:h-auto"
          >
             <img src={skyscraperDetail} alt="NYC Building" className="absolute inset-0 w-full h-full object-cover" />
             <div className="absolute bottom-6 right-6">
                <Button size="sm" className="rounded-full bg-white text-black hover:bg-white/90 shadow-lg">
                    See everything now <ArrowRight className="w-3 h-3 ml-2" />
                </Button>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

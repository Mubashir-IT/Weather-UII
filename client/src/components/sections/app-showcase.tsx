import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import phoneImage from "@assets/generated_images/hand_holding_phone_with_weather_app.png";

export function AppShowcase() {
  return (
    <section className="py-24 px-6 md:px-12 bg-gray-50 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center mb-20">
             <span className="text-sm font-medium text-gray-500 uppercase">wx.app(tm)</span>
             <h2 className="text-4xl md:text-6xl font-display text-gray-900 mt-4">
                 Weather <span className="inline-block border border-gray-300 rounded-full px-3 py-1 text-2xl align-middle mx-1">☁</span> forecast<br />
                 in your pocket <span className="inline-block bg-blue-400 rounded-full w-8 h-8 align-middle" />
             </h2>
        </div>

        <div className="relative max-w-6xl mx-auto min-h-[600px] flex items-center justify-center">
            {/* Central Phone Mockup */}
            <div className="relative z-10 w-[300px] md:w-[350px] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl bg-slate-200">
                 <img src={phoneImage} alt="App Interface" className="w-full h-full object-cover scale-110" />
                 
                 {/* Fake UI Overlay on Phone Image */}
                 <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white p-6">
                     <h3 className="text-6xl font-display mb-2">10°</h3>
                     <p className="text-2xl font-medium mb-8">It's Getting Cold ❄</p>
                 </div>
            </div>

            {/* Orbiting Elements */}
            <div className="absolute inset-0 z-0">
                 {/* Dashed Circle */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-dashed border-gray-300 rounded-full animate-[spin_60s_linear_infinite]" />
                 
                 <div className="absolute top-1/2 left-[15%] -translate-y-1/2 hidden md:block text-right pr-8">
                     <p className="text-sm text-gray-500 max-w-[150px]">14-day hourly forecast</p>
                 </div>

                 <div className="absolute top-1/2 right-[15%] -translate-y-1/2 hidden md:block pl-8">
                     <h4 className="font-bold text-gray-900">Animated wind forecast</h4>
                     <p className="text-xs text-gray-500 mt-1 max-w-[150px]">Visualize wind patterns to create a project</p>
                 </div>
            </div>
        </div>

        <div className="mt-20 flex justify-between items-end px-6 max-w-7xl mx-auto border-t border-gray-200 pt-12">
            <div className="flex gap-4">
                 <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-black border-2 border-white" />
                    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white" />
                 </div>
                 <div className="text-xs text-gray-500 max-w-[180px]">
                     Get skysavvy for an all in one weather assistant right on your device.
                 </div>
            </div>
        </div>
    </section>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20 shadow-lg">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
            <span className="sr-only">Logo</span>
            SS
          </div>
          <span className="text-white font-medium text-sm hidden sm:block">Get The App</span>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 bg-white/80 backdrop-blur-md rounded-full px-4 py-2 shadow-lg border border-white/20">
        <MapPin className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-800">NYC, United States 20°C</span>
        <div className="w-px h-4 bg-gray-300 mx-2" />
        <span className="text-sm font-medium text-gray-500">11 : 25</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-white/90 backdrop-blur-md rounded-full px-1 p-1 shadow-lg">
          <Button variant="ghost" size="sm" className="rounded-full hover:bg-gray-100 text-gray-700">skysavvy</Button>
          <Button variant="ghost" size="sm" className="rounded-full hover:bg-gray-100 text-gray-700">About</Button>
          <Button variant="default" size="sm" className="rounded-full bg-black text-white hover:bg-gray-800">Services</Button>
        </div>
        <Button variant="secondary" size="icon" className="md:hidden rounded-full bg-white/90">
          <Menu className="w-5 h-5" />
        </Button>
      </div>
    </nav>
  );
}

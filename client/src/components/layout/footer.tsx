import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-50 pt-24 pb-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-5xl font-display text-gray-900 mb-8">
                Know <span className="inline-block w-12 h-8 bg-slate-300 rounded-full align-middle mx-1" /> more<br />
                about skysavvy.
            </h2>
            
            <Button size="icon" className="rounded-full w-12 h-12 bg-black text-white hover:bg-gray-800 mb-20">
                <ArrowRight className="w-5 h-5" />
            </Button>

            <div className="w-full flex justify-between items-end border-t border-gray-200 pt-8">
                <p className="text-xs text-gray-400">Copyright © 2024. All Rights Reserved.</p>
                <div className="flex gap-4">
                    <span className="text-xs font-bold uppercase">Subscribe</span>
                    <Button size="icon" variant="outline" className="rounded-full w-8 h-8 border-gray-300">
                        <ArrowUp className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    </footer>
  );
}

import Image from "next/image";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center animate-pulse">
        <div className="relative w-20 h-20 mb-4">
          <Image 
            src="/logo.png" 
            alt="Loading..." 
            fill 
            className="object-contain" 
            priority
          />
        </div>
        <div className="h-1 w-24 bg-stone-200 rounded-full overflow-hidden">
          <div className="h-full bg-accent w-1/2 animate-[progress_1s_ease-in-out_infinite_alternate]" style={{ animationName: 'pulse-width' }}></div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse-width {
          0% { width: 10%; transform: translateX(0); }
          50% { width: 50%; }
          100% { width: 10%; transform: translateX(900%); }
        }
      `}} />
    </div>
  );
}

import { ArrowLeft, ArrowRight, Camera } from 'lucide-react';

interface NotFoundPageProps {
  onBackHome: () => void;
  onOpenPortfolio: () => void;
}

export function NotFoundPage({ onBackHome, onOpenPortfolio }: NotFoundPageProps) {
  return (
    <section className="min-h-[82vh] bg-[#1C1B15] text-[#F5F2EC] flex items-center justify-center px-5 sm:px-8 pt-28 pb-20">
      <div className="max-w-xl w-full text-center animate-fade-in">
        <div className="w-14 h-14 mx-auto rounded-full border border-[#D9BA77]/45 bg-[#26251C] flex items-center justify-center text-[#D9BA77] mb-6">
          <Camera className="w-6 h-6 stroke-[1.5]" />
        </div>

        <p className="text-[11px] font-medium tracking-[0.32em] uppercase text-[#D9BA77] mb-2">
          Page Not Found
        </p>

        <h1 className="font-serif text-[88px] sm:text-[120px] font-normal leading-none text-[#F5F2EC] tracking-tight">
          404
        </h1>

        <div className="flex items-center justify-center gap-3 my-5 max-w-[160px] mx-auto">
          <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
          <span className="text-[#D9BA77] text-xs">♡</span>
          <span className="h-[1px] flex-1 bg-[#D9BA77]/60" />
        </div>

        <p className="text-sm sm:text-base text-[#D6D0C4] font-light leading-relaxed max-w-md mx-auto mb-9">
          The page you are looking for doesn’t exist or may have been moved. Let’s take
          you back to capturing timeless stories.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={onBackHome}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#D9BA77] text-[#1C1B15] text-xs font-semibold tracking-wide hover:bg-[#C8A760] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <button
            onClick={onOpenPortfolio}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-[#D9BA77]/70 text-[#F5F2EC] text-xs font-semibold tracking-wide hover:bg-[#D9BA77] hover:text-[#1C1B15] transition-colors cursor-pointer"
          >
            View Portfolio
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

import { Check } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Service' },
  { id: 2, label: 'Date & Slot' },
  { id: 3, label: 'Documents' },
  { id: 4, label: 'Review' },
  { id: 5, label: 'Token' },
];

export default function Stepper({ currentStep, setStep }) {
  return (
    // Guaranteed 40px bottom spacing using inline styles.
    <div className="w-full max-w-[900px] mx-auto flex items-start justify-between" style={{ marginBottom: '40px' }}>
      {STEPS.map((s, i) => (
        <div key={s.id} className="flex flex-col items-center flex-1 relative">

          {/* Top Row: Lines and Circle */}
          <div className="flex w-full items-center">
            {/* Left Line */}
            <div className="flex-1 h-[3px] bg-white/[0.08] relative">
              {i === 0 && <div className="absolute inset-0 bg-[#0B1220]" />} {/* Hide first left line completely */}
              {i > 0 && <div className="absolute top-0 left-0 h-full bg-blue-600 transition-all duration-300" style={{ width: currentStep > s.id - 1 ? '100%' : '0%' }} />}
            </div>

            {/* Circle */}
            <button
              onClick={() => s.id < currentStep && setStep(s.id)}
              disabled={s.id >= currentStep}
              className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-[16px] font-bold border-2 transition-all z-10 ${currentStep === s.id
                  ? 'bg-[#131C2E] border-blue-500 text-blue-400 shadow-[0_0_0_6px_rgba(59,130,246,0.1)]'
                  : currentStep > s.id
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-[#131C2E] border-white/[0.08] text-slate-500'
                }`}
            >
              {currentStep > s.id ? <Check size={20} strokeWidth={3} /> : s.id}
            </button>

            {/* Right Line */}
            <div className="flex-1 h-[3px] bg-white/[0.08] relative">
              {i === STEPS.length - 1 && <div className="absolute inset-0 bg-[#0B1220]" />} {/* Hide last right line completely */}
              {i < STEPS.length - 1 && <div className="absolute top-0 left-0 h-full bg-blue-600 transition-all duration-300" style={{ width: currentStep > s.id ? '100%' : '0%' }} />}
            </div>
          </div>

          {/* Bottom Row: Label (No absolute positioning!) */}
          <span className={`mt-4 text-[14px] font-semibold whitespace-nowrap text-center ${currentStep === s.id ? 'text-blue-400' : currentStep > s.id ? 'text-slate-200' : 'text-slate-500'
            }`}>
            {s.label}
          </span>

        </div>
      ))}
    </div>
  );
}

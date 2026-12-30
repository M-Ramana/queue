export default function ActionFooter({ onBack, onNext, backLabel = 'Cancel', nextLabel = 'Continue', nextDisabled = false, showBack = true, showNext = true }) {
  return (
    <div className="w-full border-t border-white/10 bg-[#0B1220] py-6 sticky bottom-0 z-40 mt-auto box-border">
      <div
        className="mx-auto flex items-center justify-between gap-4 box-border"
        style={{ maxWidth: '1440px', width: '100%', padding: '0 clamp(24px, 5vw, 80px)' }}
      >
        {showBack ? (
          <button
            onClick={onBack}
            className="h-[56px] px-10 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-semibold text-[16px] transition-colors border border-white/10 flex-1 sm:flex-none"
          >
            {backLabel}
          </button>
        ) : <div />}

        {showNext && (
          <button
            onClick={onNext}
            disabled={nextDisabled}
            className={`h-[56px] px-10 rounded-2xl font-semibold text-[16px] transition-all flex-1 sm:flex-none ${nextDisabled
                ? 'bg-white/5 text-slate-500 cursor-not-allowed border border-white/5'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
              }`}
          >
            {nextLabel}
          </button>
        )}
      </div>
    </div>
  );
}

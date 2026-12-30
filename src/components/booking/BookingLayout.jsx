export default function BookingLayout({ children }) {
  return (
    // Explicitly pushing the layout down by 88px using inline styles to guarantee it clears the fixed navbar.
    // This is 100% foolproof and avoids any Tailwind JIT compilation issues with arbitrary values.
    <div className="min-h-screen bg-[#0B1220] text-slate-200 font-sans flex flex-col relative" style={{ paddingTop: '88px' }}>

      {/* 40px padding top exactly as requested before the stepper */}
      <div
        className="mx-auto flex-1 flex flex-col box-border"
        style={{ maxWidth: '1440px', width: '100%', padding: '0 clamp(24px, 5vw, 80px)', paddingTop: '40px' }}
      >
        {children}
      </div>
    </div>
  );
}

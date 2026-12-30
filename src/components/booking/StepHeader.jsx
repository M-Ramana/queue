export default function StepHeader({ title, subtitle }) {
  return (
    <div className="w-full flex flex-col mt-[40px] mb-[60px]">
      <h1 className="text-[52px] font-bold text-white leading-tight mb-[16px] tracking-tight">{title}</h1>
      <p className="text-[18px] text-slate-400 font-light leading-relaxed max-w-3xl">{subtitle}</p>
    </div>
  );
}

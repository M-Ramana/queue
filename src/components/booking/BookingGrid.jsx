export default function BookingGrid({ children }) {
  return (
    <div className="w-full box-border grid grid-cols-1 lg:grid-cols-[minmax(320px,1fr)_minmax(520px,1.4fr)_minmax(300px,0.8fr)] gap-[32px] items-start mb-[60px] flex-1">
      {children}
    </div>
  );
}

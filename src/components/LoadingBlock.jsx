export function LoadingCard({ tall = false }) {
  return (
    <div className={`loading-card ${tall ? "min-h-[520px]" : "min-h-[360px]"} rounded-[30px] p-5`}>
      <div className={`loading-shimmer rounded-[24px] ${tall ? "h-64" : "h-44"}`} />
      <div className="mt-5 space-y-3">
        <div className="loading-shimmer h-3 w-24 rounded-full" />
        <div className="loading-shimmer h-5 w-full rounded-full" />
        <div className="loading-shimmer h-5 w-4/5 rounded-full" />
        <div className="loading-shimmer h-4 w-full rounded-full" />
        <div className="loading-shimmer h-4 w-2/3 rounded-full" />
      </div>
    </div>
  );
}

export function LoadingSidebar() {
  return (
    <div className="space-y-5">
      <div className="loading-card rounded-[30px] p-5">
        <div className="loading-shimmer h-5 w-32 rounded-full" />
        <div className="mt-5 space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="space-y-2 border-b border-white/8 pb-4 last:border-none last:pb-0">
              <div className="loading-shimmer h-4 w-full rounded-full" />
              <div className="loading-shimmer h-3 w-28 rounded-full" />
            </div>
          ))}
        </div>
      </div>
      <div className="loading-card rounded-[30px] p-5">
        <div className="loading-shimmer h-5 w-28 rounded-full" />
        <div className="mt-5 flex flex-wrap gap-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="loading-shimmer h-9 w-24 rounded-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

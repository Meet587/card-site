export const DecorativeBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Animated decorative lines */}
      <div className="absolute top-[10%] left-[15%] w-24 h-24 opacity-40 animate-float">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g
            stroke="hsl(var(--profile-gradient-start))"
            strokeWidth="3"
            fill="none"
          >
            <line x1="0" y1="10" x2="100" y2="10" />
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="0" y1="50" x2="100" y2="50" />
            <line x1="0" y1="70" x2="100" y2="70" />
          </g>
        </svg>
      </div>

      <div className="absolute top-[20%] right-[10%] w-32 h-32 opacity-40 animate-float-delayed">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g
            stroke="hsl(var(--profile-gradient-end))"
            strokeWidth="3"
            fill="none"
          >
            <line x1="0" y1="10" x2="100" y2="10" />
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="0" y1="50" x2="100" y2="50" />
            <line x1="0" y1="70" x2="100" y2="70" />
          </g>
        </svg>
      </div>

      <div className="absolute bottom-[15%] left-[10%] w-28 h-28 opacity-40 animate-float">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g
            stroke="hsl(var(--profile-gradient-start))"
            strokeWidth="3"
            fill="none"
          >
            <line x1="0" y1="10" x2="100" y2="10" />
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="0" y1="50" x2="100" y2="50" />
            <line x1="0" y1="70" x2="100" y2="70" />
          </g>
        </svg>
      </div>

      <div className="absolute bottom-[25%] right-[20%] w-20 h-20 opacity-40 animate-float-delayed">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g
            stroke="hsl(var(--profile-gradient-end))"
            strokeWidth="3"
            fill="none"
          >
            <line x1="0" y1="10" x2="100" y2="10" />
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="0" y1="50" x2="100" y2="50" />
            <line x1="0" y1="70" x2="100" y2="70" />
          </g>
        </svg>
      </div>

      <div className="absolute top-[60%] left-[5%] w-16 h-16 opacity-40 animate-float">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g
            stroke="hsl(var(--profile-gradient-start))"
            strokeWidth="3"
            fill="none"
          >
            <line x1="0" y1="10" x2="100" y2="10" />
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="0" y1="50" x2="100" y2="50" />
            <line x1="0" y1="70" x2="100" y2="70" />
          </g>
        </svg>
      </div>

      <div className="absolute top-[40%] right-[8%] w-24 h-24 opacity-40 animate-float-delayed">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <g
            stroke="hsl(var(--profile-gradient-end))"
            strokeWidth="3"
            fill="none"
          >
            <line x1="0" y1="10" x2="100" y2="10" />
            <line x1="0" y1="30" x2="100" y2="30" />
            <line x1="0" y1="50" x2="100" y2="50" />
            <line x1="0" y1="70" x2="100" y2="70" />
          </g>
        </svg>
      </div>
    </div>
  );
};

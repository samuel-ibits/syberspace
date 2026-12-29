type LogoProps = { width?: number; height?: number; markOnly?: boolean; inverse?: boolean; monochromeText?: boolean; className?: string };

/** The original Syberspace mark: a monitor, rising chart, and Syberspace wordmark. */
export default function Logo({ width = 182, height = 42, markOnly = false, inverse = false, monochromeText = false, className }: LogoProps) {
  const textColor = inverse ? "#FFFFFF" : monochromeText ? "#0A0F1E" : "currentColor";
  const viewWidth = markOnly ? 44 : 232;
  return <svg className={className} width={width} height={height} viewBox={`0 0 ${viewWidth} 44`} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={markOnly ? "Syberspace logo mark" : "Syberspace"}>
    <defs>
      <linearGradient id="syber-logo-gradient" x1="2" y1="2" x2="42" y2="30" gradientUnits="userSpaceOnUse"><stop stopColor="#00D4FF"/><stop offset="1" stopColor="#7C3AED"/></linearGradient>
      <linearGradient id="syber-logo-screen" x1="4" y1="4" x2="4" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#00D4FF" stopOpacity=".3"/><stop offset="1" stopColor="#7C3AED" stopOpacity="0"/></linearGradient>
      <linearGradient id="syber-logo-text" x1="113" y1="10" x2="220" y2="30" gradientUnits="userSpaceOnUse"><stop stopColor="#00D4FF"/><stop offset="1" stopColor="#7C3AED"/></linearGradient>
    </defs>
    <rect x="2" y="2" width="40" height="28" rx="3.5" stroke="url(#syber-logo-gradient)" strokeWidth="2"/>
    <rect x="4" y="4" width="36" height="24" rx="2" fill="url(#syber-logo-screen)" opacity=".4"/>
    <rect x="19" y="30" width="6" height="5" rx="1" fill="url(#syber-logo-gradient)"/><rect x="13" y="35" width="18" height="3" rx="1.5" fill="url(#syber-logo-gradient)"/>
    <path d="M8 22 13 17 18 19 23 13 28 15 33 10 38 12" stroke="url(#syber-logo-gradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity=".25"/><path d="M8 22 13 17 18 19 23 13 28 15 33 10 38 12" stroke="url(#syber-logo-gradient)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    {[[8,22],[18,19],[23,13],[33,10],[38,12]].map(([x,y], i) => <circle key={i} cx={x} cy={y} r="1.5" fill={i === 2 ? "#7C3AED" : "#00D4FF"}/>) }
    {!markOnly && <><text x="52" y="30" fill={textColor} fontFamily="Arial, Helvetica, sans-serif" fontSize="22" fontWeight="700" letterSpacing="-.5">Syber</text><text x="113" y="30" fill="url(#syber-logo-text)" fontFamily="Arial, Helvetica, sans-serif" fontSize="22" fontWeight="700" letterSpacing="-.5">space</text></>}
  </svg>;
}

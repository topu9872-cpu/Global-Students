const Global_Cap = () => {
  return (
     <div>
             <svg
  width="44"
  height="38"
  viewBox="0 0 48 40"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  className="transition-transform duration-200 group-hover:scale-105"
>
  {/* Mortarboard Top */}
  <path d="M24 3L2 14L24 25L46 14L24 3Z" fill="#0B224B" />

  {/* Cap Skull Base */}
  <path
    d="M11 20V29C11 33 17 36 24 36C31 36 37 33 37 29V20L24 27L11 20Z"
    fill="#102C5E"
  />

  {/* Center Gold Button */}
  <circle cx="24" cy="14" r="2" fill="#FBBF24" />

  {/* Draping Ribbon / Cord with subtle sag */}
  <path
    d="M24 14C30.5 14.5 36.5 16.5 40.5 18.8C41.4 19.3 41.6 20.2 41.6 21.5V24"
    stroke="#FBBF24"
    strokeWidth="2"
    strokeLinecap="round"
  />

  {/* Ribbon Knot / Collar */}
  <rect x="39.3" y="23.5" width="4.6" height="2.6" rx="1.3" fill="#D97706" />

  {/* Tapered Ribbon / Tassel Body */}
  <path
    d="M39.8 26.1H43.4L44.6 34.8C44.7 35.3 44.2 35.7 43.7 35.5L42.3 34.8L41.6 35.8L40.9 34.8L39.5 35.5C39 35.7 38.5 35.3 38.6 34.8L39.8 26.1Z"
    fill="#FBBF24"
  />

  {/* Highlight & Strand Separators for Depth */}
  <path
    d="M40.6 27.2L40.1 34M42.6 27.2L43.1 34"
    stroke="#D97706"
    strokeWidth="0.9"
    strokeLinecap="round"
  />
</svg>
                  </div>
  );
};

export default Global_Cap;
import React from "react";

const Logo = ({ dark = false }: { dark?: boolean }) => {
  return (
    <span className="d-inline-flex align-items-center gap-2" aria-label="TradeEdge">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="36" height="36" rx="9" fill="#0050db" />
        <path d="M7 25L14 18L19 22L29 11" stroke="#fdad00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 11H29V17" stroke="#fdad00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-0.5px", lineHeight: 1, color: dark ? "#071431" : "#ffffff" }}>
        Trade<span style={{ color: "#fdad00" }}>Edge</span>
      </span>
    </span>
  );
};

export default Logo;

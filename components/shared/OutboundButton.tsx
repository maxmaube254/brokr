import React from "react";

type OutboundButtonProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

// External affiliate link. rel="sponsored" marks it as a paid link for search engines.
const OutboundButton = ({ href, className, children, ariaLabel }: OutboundButtonProps) => {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="sponsored nofollow noopener noreferrer" className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
};

export default OutboundButton;

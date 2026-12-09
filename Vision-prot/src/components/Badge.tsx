import { useId, type ReactNode } from "react";

interface BadgeProps {
  top: string;
  bottom: string;
  children: ReactNode;
}

export default function Badge({ top, bottom, children }: BadgeProps) {
  const id = useId().replace(/:/g, "");

  return (
    <div className="badge" role="img" aria-label={`${top} ${bottom}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id={`${id}t`} d="M 30,100 A 70,70 0 0 1 170,100" />
          <path id={`${id}b`} d="M 12,100 A 88,88 0 0 0 188,100" />
        </defs>
        <circle cx="100" cy="100" r="96" className="badge__ring" />
        <circle cx="100" cy="100" r="62" className="badge__ring badge__ring--thin" />
        <circle cx="100" cy="100" r="50" className="badge__core" />
        <text className="badge__text">
          <textPath href={`#${id}t`} startOffset="50%" textAnchor="middle">
            {top}
          </textPath>
        </text>
        <text className="badge__text">
          <textPath href={`#${id}b`} startOffset="50%" textAnchor="middle">
            {bottom}
          </textPath>
        </text>
      </svg>
      <div className="badge__center">{children}</div>
    </div>
  );
}
export default function Contours({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0 445 Q130 365 260 430 T520 410 T800 438" stroke="currentColor" strokeWidth="1.5" opacity="0.20" />
      <path d="M0 480 Q150 405 300 468 T590 448 T800 475" stroke="currentColor" strokeWidth="1.5" opacity="0.16" />
      <path d="M0 515 Q170 455 330 510 T650 492 T800 510" stroke="currentColor" strokeWidth="1.5" opacity="0.13" />
      <path d="M75 402 Q205 320 330 390 T575 365 T760 400" stroke="currentColor" strokeWidth="1.5" opacity="0.15" />
      <path d="M130 360 Q245 290 365 350 T560 330 T700 365" stroke="currentColor" strokeWidth="1.5" opacity="0.12" />
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.20">
        <path d="M670 332 V268 M670 268 L646 302 M670 268 L694 302 M670 288 L650 317 M670 288 L690 317" />
        <path d="M718 355 V302 M718 302 L699 328 M718 302 L737 328 M718 320 L702 342 M718 320 L734 342" />
      </g>
    </svg>
  );
}

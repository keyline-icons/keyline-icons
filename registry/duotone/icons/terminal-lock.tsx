import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TerminalLock({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 5L8.5571 10.6204C8.7899 10.8199 8.7899 11.1801 8.5571 11.3796L2 17M18 19L11 19" strokeOpacity="0.4"/>
      <path d="M16 9L21 9C21.5523 9 22 9.4477 22 10L22 13C22 13.5523 21.5523 14 21 14L16 14C15.4477 14 15 13.5523 15 13L15 10C15 9.4477 15.4477 9 16 9Z" fill="currentColor" stroke="none"/>
      <path d="M16 9L21 9C21.5523 9 22 9.4477 22 10L22 13C22 13.5523 21.5523 14 21 14L16 14C15.4477 14 15 13.5523 15 13L15 10C15 9.4477 15.4477 9 16 9ZM16.5 9L16.5 7C16.5 5.8954 17.3954 5 18.5 5C19.6046 5 20.5 5.8954 20.5 7L20.5 9"/>
    </svg>
  )
}

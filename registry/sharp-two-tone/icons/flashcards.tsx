import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Flashcards({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M15 14.5L15 22C15 22.5523 14.5523 23 14 23L2 23C1.4477 23 1 22.5523 1 22L1 7C1 6.4477 1.4477 6 2 6L14 6C14.5523 6 15 6.4477 15 7L15 14.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 7L14 7L14 22L2 22L2 7ZM10.3038 2.9897L10.5505 2L22 4.8547L18.3712 19.4091"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BotZap({ size = 24, ...props }: IconProps) {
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
      <path d="M13 4.618L13 8C13 8.5523 12.5523 9 12 9L5 9L5 20L19 20L19 12L21 12L21 13.5L23 13.5L23 15.5L21 15.5L21 21C21 21.5523 20.5523 22 20 22L4 22C3.4477 22 3 21.5523 3 21L3 15.5L1 15.5L1 13.5L3 13.5L3 8C3 7.4477 3.4477 7 4 7L11 7L11 4.618C10.6931 4.3434 10.5 3.9442 10.5 3.5C10.5 2.6716 11.1716 2 12 2C12.8284 2 13.5 2.6716 13.5 3.5C13.5 3.9442 13.3069 4.3434 13 4.618ZM10 11L10 14L8 14L8 11ZM16 11L16 14L14 14L14 11ZM8 16L16 16L16 18L8 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M20.2929 2.7071L17 6L21 6L17.7071 9.2929"/>
    </svg>
  )
}

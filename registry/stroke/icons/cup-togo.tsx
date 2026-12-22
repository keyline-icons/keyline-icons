import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CupTogo({ size = 24, ...props }: IconProps) {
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
      <path d="M5.4 7L6.5955 2.7304C6.7164 2.2985 7.11 2 7.5585 2L16.4415 2C16.89 2 17.2836 2.2985 17.4045 2.7304L18.6 7M4 7L20 7M4.7 7L6.4686 20.2643C6.6011 21.2579 7.4486 22 8.451 22L15.549 22C16.5514 22 17.3989 21.2579 17.5314 20.2643L19.3 7M5.2333 11L18.7667 11M6.0333 17L17.9667 17M9.7444 11L10.0111 17M14.2556 11L13.9889 17"/>
    </svg>
  )
}

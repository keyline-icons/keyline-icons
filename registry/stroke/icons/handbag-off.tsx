import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandbagOff({ size = 24, ...props }: IconProps) {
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
      <path d="M9.519 3.8622C10.2009 3.3223 11.0628 3 12 3C14.2091 3 16 4.7909 16 7M12.6569 7L17 7C18.6569 7 20 8.3431 20 10L20 14.3431M19.5619 19.5619C19.0349 20.4243 18.0847 21 17 21L7 21C5.3431 21 4 19.6569 4 18L4 10C4 8.3431 5.3431 7 7 7M2 2L22 22"/>
    </svg>
  )
}

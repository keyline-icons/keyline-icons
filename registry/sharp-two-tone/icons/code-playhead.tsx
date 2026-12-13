import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CodePlayhead({ size = 24, ...props }: IconProps) {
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
      <path d="M9 14C11.2091 14 13 15.7909 13 18C13 20.2091 11.2091 22 9 22C6.7909 22 5 20.2091 5 18C5 15.7909 6.7909 14 9 14Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6.2929 2.7071L2 7L6.2929 11.2929M17.7071 2.7071L22 7L17.7071 11.2929M1 18L6 18M12 18L23 18M9 15C10.6569 15 12 16.3431 12 18C12 19.6569 10.6569 21 9 21C7.3431 21 6 19.6569 6 18C6 16.3431 7.3431 15 9 15Z"/>
    </svg>
  )
}

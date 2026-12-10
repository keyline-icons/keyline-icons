import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ShoppingBagCheck({ size = 24, ...props }: IconProps) {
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
      <path d="M17.1172 2.0068C17.3872 2.0387 17.6346 2.1801 17.7998 2.4004L20.7998 6.4004C20.9296 6.5735 21 6.7837 21 7L21 13L19 13L19 8L5 8L5 20L11 20L11 22L4 22C3.4477 22 3 21.5523 3 21L3 7C3 6.7837 3.0704 6.5735 3.2002 6.4004L6.2002 2.4004L6.2754 2.3105C6.463 2.1134 6.7245 2 7 2L17 2L17.1172 2.0068Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15 10L15 11C15 12.6569 13.6569 14 12 14C10.3431 14 9 12.6569 9 11L9 10M13.7071 18.7071L16 21L20.2929 16.7071"/>
    </svg>
  )
}

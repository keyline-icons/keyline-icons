import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FlagHill({ size = 24, ...props }: IconProps) {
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
      <path d="M1.1294 20.508C4.1963 15.0817 7.7901 12 12 12C16.2099 12 19.8037 15.0817 22.8706 20.508C22.9554 20.6581 23 20.8276 23 21C23 21.5523 22.5523 22 22 22L2 22C1.4477 22 1 21.5523 1 21C1 20.8276 1.0446 20.6581 1.1294 20.508ZM12.3162 2.0513L21.3162 5.0513C21.7246 5.1874 22 5.5696 22 6C22 6.4304 21.7246 6.8126 21.3162 6.9487L12.3162 9.9487C12.2142 9.9827 12.1074 10 11.9999 10C11.4476 10 10.9999 9.5523 11 9L11 3C10.9999 2.4477 11.4476 2 11.9999 2C12.1074 2 12.2142 2.0173 12.3162 2.0513Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 21C5.0144 15.6667 8.3477 13 12 13C15.6523 13 18.9856 15.6667 22 21ZM12 3L21 6L12 9L12 3ZM12 3L12 13"/>
    </svg>
  )
}

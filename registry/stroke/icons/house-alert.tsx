import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HouseAlert({ size = 24, ...props }: IconProps) {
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
      <path d="M3 11.8473L11.7072 4.4703C12.0802 4.1543 12.5401 3.9963 13 3.9963M5 10.1528L5 20C5 21.1046 5.8954 22 7 22L19 22C20.1046 22 21 21.1046 21 20L21 12M10 22L10 19C10 17.3431 11.3431 16 13 16C14.6569 16 16 17.3431 16 19L16 22M19 2L19 4"/>
      <path d="M20 8C20 8.5523 19.5523 9 19 9C18.4477 9 18 8.5523 18 8C18 7.4477 18.4477 7 19 7C19.5523 7 20 7.4477 20 8Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

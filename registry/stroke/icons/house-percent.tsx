import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HousePercent({ size = 24, ...props }: IconProps) {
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
      <path d="M2 10.8473L10.7072 3.4703C11.4532 2.8383 12.5468 2.8383 13.2928 3.4703L22 10.8473M4 9.1528L4 19C4 20.1046 4.8954 21 6 21L18 21C19.1046 21 20 20.1046 20 19L20 9.1528M9 16.9L15 10.9"/>
      <path d="M8.4 9.8C9.1732 9.8 9.8 10.4268 9.8 11.2C9.8 11.9732 9.1732 12.6 8.4 12.6C7.6268 12.6 7 11.9732 7 11.2C7 10.4268 7.6268 9.8 8.4 9.8ZM15.6 15.2C16.3732 15.2 17 15.8268 17 16.6C17 17.3732 16.3732 18 15.6 18C14.8268 18 14.2 17.3732 14.2 16.6C14.2 15.8268 14.8268 15.2 15.6 15.2Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

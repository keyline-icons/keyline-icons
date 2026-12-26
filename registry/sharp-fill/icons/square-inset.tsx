import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SquareInset({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21ZM7 15.5858L4 18.5858L5.4142 20L8.4142 17L15.5858 17L18.5858 20L20 18.5858L17 15.5858L17 8.4142L20 5.4142L18.5858 4L15.5858 7L8.4142 7L5.4142 4L4 5.4142L7 8.4142Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
      <path d="M9 9L15 9L15 15L9 15Z" fill="currentColor"/>
    </svg>
  )
}

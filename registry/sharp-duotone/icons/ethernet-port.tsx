import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EthernetPort({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2L22 2C22.5523 2 23 2.4477 23 3L23 13C23 13.5523 22.5523 14 22 14L19 14L19 17C19 17.5523 18.5523 18 18 18L16 18L16 21C16 21.5523 15.5523 22 15 22L9 22C8.4477 22 8 21.5523 8 21L8 18L6 18C5.4477 18 5 17.5523 5 17L5 14L2 14C1.4477 14 1 13.5523 1 13L1 3C1 2.4477 1.4477 2 2 2Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M7 4L7 8L5 8L5 4ZM11 4L11 8L9 8L9 4ZM15 4L15 8L13 8L13 4ZM19 4L19 8L17 8L17 4Z" fill="currentColor"/>
    </svg>
  )
}

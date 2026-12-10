import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Sunrise({ size = 24, ...props }: IconProps) {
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
      <path d="M12 12.5C15.0376 12.5 17.5 14.9624 17.5 18C17.5 18.5523 17.0523 19 16.5 19L7.5 19C6.9477 19 6.5 18.5523 6.5 18C6.5 14.9624 8.9624 12.5 12 12.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 22H22M12 9V2M8.5 5.5L12 2L15.5 5.5" fill="none" strokeOpacity="0.4"/>
      <path d="M7.5 18C7.5 15.5147 9.5147 13.5 12 13.5C14.4853 13.5 16.5 15.5147 16.5 18M2 18H3.5M20.5 18H22M4.9289 10.9289L5.9896 11.9896M19.0711 10.9289L18.0104 11.9896" fill="none"/>
    </svg>
  )
}

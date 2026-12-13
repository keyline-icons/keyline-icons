import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function VectorPolygon({ size = 24, ...props }: IconProps) {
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
      <path d="M9.5 1L14.5 1C15.0523 1 15.5 1.4477 15.5 2L15.5 7C15.5 7.5523 15.0523 8 14.5 8L9.5 8C8.9477 8 8.5 7.5523 8.5 7L8.5 2C8.5 1.4477 8.9477 1 9.5 1ZM14.5 16L19.5 16C20.0523 16 20.5 16.4477 20.5 17L20.5 22C20.5 22.5523 20.0523 23 19.5 23L14.5 23C13.9477 23 13.5 22.5523 13.5 22L13.5 17C13.5 16.4477 13.9477 16 14.5 16ZM4.5 16L9.5 16C10.0523 16 10.5 16.4477 10.5 17L10.5 22C10.5 22.5523 10.0523 23 9.5 23L4.5 23C3.9477 23 3.5 22.5523 3.5 22L3.5 17C3.5 16.4477 3.9477 16 4.5 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9.5 2L14.5 2L14.5 7L9.5 7L9.5 2ZM14.5 17L19.5 17L19.5 22L14.5 22L14.5 17ZM4.5 17L9.5 17L9.5 22L4.5 22L4.5 17ZM14.5 6.2L21 10.5L18 17M9.5 6.2L3 10.5L6 17M14.5 19.5L9.5 19.5"/>
    </svg>
  )
}

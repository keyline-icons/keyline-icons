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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M10.5 1L13.5 1C14.6046 1 15.5 1.8954 15.5 3L15.5 6C15.5 7.1046 14.6046 8 13.5 8L10.5 8C9.3954 8 8.5 7.1046 8.5 6L8.5 3C8.5 1.8954 9.3954 1 10.5 1ZM15.5 16L18.5 16C19.6046 16 20.5 16.8954 20.5 18L20.5 21C20.5 22.1046 19.6046 23 18.5 23L15.5 23C14.3954 23 13.5 22.1046 13.5 21L13.5 18C13.5 16.8954 14.3954 16 15.5 16ZM5.5 16L8.5 16C9.6046 16 10.5 16.8954 10.5 18L10.5 21C10.5 22.1046 9.6046 23 8.5 23L5.5 23C4.3954 23 3.5 22.1046 3.5 21L3.5 18C3.5 16.8954 4.3954 16 5.5 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10.5 2L13.5 2C14.0523 2 14.5 2.4477 14.5 3L14.5 6C14.5 6.5523 14.0523 7 13.5 7L10.5 7C9.9477 7 9.5 6.5523 9.5 6L9.5 3C9.5 2.4477 9.9477 2 10.5 2ZM15.5 17L18.5 17C19.0523 17 19.5 17.4477 19.5 18L19.5 21C19.5 21.5523 19.0523 22 18.5 22L15.5 22C14.9477 22 14.5 21.5523 14.5 21L14.5 18C14.5 17.4477 14.9477 17 15.5 17ZM5.5 17L8.5 17C9.0523 17 9.5 17.4477 9.5 18L9.5 21C9.5 21.5523 9.0523 22 8.5 22L5.5 22C4.9477 22 4.5 21.5523 4.5 21L4.5 18C4.5 17.4477 4.9477 17 5.5 17ZM14.5 6.2L20.5341 10.0134C20.9704 10.2892 21.1252 10.8518 20.8913 11.3119L18 17M9.5 6.2L3.4659 10.0134C3.0296 10.2892 2.8748 10.8518 3.1087 11.3119L6 17M14.5 19.5L9.5 19.5"/>
    </svg>
  )
}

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
      <path d="M14.5 6.2L20.5341 10.0134C20.9704 10.2892 21.1252 10.8518 20.8913 11.3119L18 17M9.5 6.2L3.4659 10.0134C3.0296 10.2892 2.8748 10.8518 3.1087 11.3119L6 17M14.5 19.5L9.5 19.5" strokeOpacity="0.4"/>
      <path d="M10.5 1L13.5 1C14.6046 1 15.5 1.8954 15.5 3L15.5 6C15.5 7.1046 14.6046 8 13.5 8L10.5 8C9.3954 8 8.5 7.1046 8.5 6L8.5 3C8.5 1.8954 9.3954 1 10.5 1ZM15.5 16L18.5 16C19.6046 16 20.5 16.8954 20.5 18L20.5 21C20.5 22.1046 19.6046 23 18.5 23L15.5 23C14.3954 23 13.5 22.1046 13.5 21L13.5 18C13.5 16.8954 14.3954 16 15.5 16ZM5.5 16L8.5 16C9.6046 16 10.5 16.8954 10.5 18L10.5 21C10.5 22.1046 9.6046 23 8.5 23L5.5 23C4.3954 23 3.5 22.1046 3.5 21L3.5 18C3.5 16.8954 4.3954 16 5.5 16Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

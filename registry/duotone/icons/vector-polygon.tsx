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
      <path d="M14.25 6.1371L17.5 8.8629M19.0625 13L17.6875 17.5M14.75 19.75L9.25 19.75M6.3125 17.5L4.9375 13M6.5 8.8629L9.75 6.1371" strokeOpacity="0.4"/>
      <path d="M10.75 1L13.25 1C14.3546 1 15.25 1.8954 15.25 3L15.25 5.5C15.25 6.6046 14.3546 7.5 13.25 7.5L10.75 7.5C9.6454 7.5 8.75 6.6046 8.75 5.5L8.75 3C8.75 1.8954 9.6454 1 10.75 1ZM18.5 7.5L21 7.5C22.1046 7.5 23 8.3954 23 9.5L23 12C23 13.1046 22.1046 14 21 14L18.5 14C17.3954 14 16.5 13.1046 16.5 12L16.5 9.5C16.5 8.3954 17.3954 7.5 18.5 7.5ZM15.75 16.5L18.25 16.5C19.3546 16.5 20.25 17.3954 20.25 18.5L20.25 21C20.25 22.1046 19.3546 23 18.25 23L15.75 23C14.6454 23 13.75 22.1046 13.75 21L13.75 18.5C13.75 17.3954 14.6454 16.5 15.75 16.5ZM5.75 16.5L8.25 16.5C9.3546 16.5 10.25 17.3954 10.25 18.5L10.25 21C10.25 22.1046 9.3546 23 8.25 23L5.75 23C4.6454 23 3.75 22.1046 3.75 21L3.75 18.5C3.75 17.3954 4.6454 16.5 5.75 16.5ZM3 7.5L5.5 7.5C6.6046 7.5 7.5 8.3954 7.5 9.5L7.5 12C7.5 13.1046 6.6046 14 5.5 14L3 14C1.8954 14 1 13.1046 1 12L1 9.5C1 8.3954 1.8954 7.5 3 7.5Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Drill({ size = 24, ...props }: IconProps) {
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
      <path d="M5.7547 10.9941C3.1072 10.8662 1 8.6791 1 6C1 3.2386 3.2386 1 6 1L10 1L14 1C14.9319 1 15.715 1.6374 15.937 2.5L18 2.5C19.1046 2.5 20 3.3954 20 4.5L20 6L20 7.5C20 8.6046 19.1046 9.5 18 9.5L15.937 9.5C15.715 10.3626 14.9319 11 14 11L11.8951 11L11.5495 14.1104L11.1422 17.776C11.0015 19.0422 9.9313 20 8.6574 20L7.5 20L6.8699 20C5.2705 20 4.0826 18.519 4.4294 16.9577L5.2266 13.3704Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6 2L14 2C14.5523 2 15 2.4477 15 3L15 9C15 9.5523 14.5523 10 14 10L6 10C3.7909 10 2 8.2091 2 6C2 3.7909 3.7909 2 6 2M15 3.5L18 3.5C18.5523 3.5 19 3.9477 19 4.5L19 7.5C19 8.0523 18.5523 8.5 18 8.5L15 8.5M19 6L22 6M7 10L5.4056 17.1746C5.1975 18.1114 5.9103 19 6.8699 19L8.6574 19C9.4218 19 10.0639 18.4253 10.1483 17.6656L11 10M10.5556 14L13 14M7.5 19C7.5 21 6 22 4 22L2 22"/>
    </svg>
  )
}

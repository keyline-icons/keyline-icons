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
      <path d="M15 3.5L18 3.5C18.5523 3.5 19 3.9477 19 4.5L19 7.5C19 8.0523 18.5523 8.5 18 8.5L15 8.5M19 6L22 6M7 10L5.4056 17.1746C5.1975 18.1114 5.9103 19 6.8699 19L8.6574 19C9.4218 19 10.0639 18.4253 10.1483 17.6656L11 10M10.5556 14L13 14M7.5 19C7.5 21 6 22 4 22L2 22" strokeOpacity="0.4"/>
      <path d="M10 1L14 1C15.1046 1 16 1.8954 16 3L16 9C16 10.1046 15.1046 11 14 11L6 11C3.2386 11 1 8.7614 1 6C1 3.2386 3.2386 1 6 1Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

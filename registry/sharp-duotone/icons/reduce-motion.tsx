import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ReduceMotion({ size = 24, ...props }: IconProps) {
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
      <path d="M18 2C20.7614 2 23 4.2386 23 7C23 9.7614 20.7614 12 18 12C15.2386 12 13 9.7614 13 7C13 4.2386 15.2386 2 18 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1 19L23 19" strokeOpacity="0.4"/>
      <path d="M1 7L11 7M5 3L11.6754 3M5 11L11.6754 11"/>
      <path d="M7 16C8.6569 16 10 17.3431 10 19C10 20.6569 8.6569 22 7 22C5.3431 22 4 20.6569 4 19C4 17.3431 5.3431 16 7 16Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

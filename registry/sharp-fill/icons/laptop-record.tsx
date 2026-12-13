import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function LaptopRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M4 16L4 4L11 4M2 16L22 16L22 20L2 20L2 16Z"/>
      <path d="M18 3C20.7614 3 23 5.2386 23 8C23 10.7614 20.7614 13 18 13C15.2386 13 13 10.7614 13 8C13 5.2386 15.2386 3 18 3ZM18 6.5C17.1716 6.5 16.5 7.1716 16.5 8C16.5 8.8284 17.1716 9.5 18 9.5C18.8284 9.5 19.5 8.8284 19.5 8C19.5 7.1716 18.8284 6.5 18 6.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}

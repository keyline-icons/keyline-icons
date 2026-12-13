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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2.5 15L21.5 15C22.3284 15 23 15.6716 23 16.5L23 18C23 19.6569 21.6569 21 20 21L4 21C2.3431 21 1 19.6569 1 18L1 16.5C1 15.6716 1.6716 15 2.5 15ZM18 3C20.7614 3 23 5.2386 23 8C23 10.7614 20.7614 13 18 13C15.2386 13 13 10.7614 13 8C13 5.2386 15.2386 3 18 3Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 16L4 6C4 4.8954 4.8954 4 6 4L10 4M2.5 16L21.5 16C21.7761 16 22 16.2239 22 16.5L22 18C22 19.1046 21.1046 20 20 20L4 20C2.8954 20 2 19.1046 2 18L2 16.5C2 16.2239 2.2239 16 2.5 16ZM18 4C20.2091 4 22 5.7909 22 8C22 10.2091 20.2091 12 18 12C15.7909 12 14 10.2091 14 8C14 5.7909 15.7909 4 18 4Z"/>
      <path d="M18 7C18.5523 7 19 7.4477 19 8C19 8.5523 18.5523 9 18 9C17.4477 9 17 8.5523 17 8C17 7.4477 17.4477 7 18 7Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Monitor2Record({ size = 24, ...props }: IconProps) {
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
      <path d="M5 2L10 2C10.5523 2 11 2.4477 11 3L11 12C11 13.1046 11.8954 14 13 14L21.8284 14C22.1531 14 22.4575 14.1576 22.6449 14.4226C22.8324 14.6877 22.8794 15.0273 22.7712 15.3333C22.2062 16.9315 20.6951 18 19 18L13 18L13 20L16 20C16.5523 20 17 20.4477 17 21C17 21.5523 16.5523 22 16 22L8 22C7.4477 22 7 21.5523 7 21C7 20.4477 7.4477 20 8 20L11 20L11 18L5 18C2.7909 18 1 16.2091 1 14L1 6C1 3.7909 2.7909 2 5 2ZM18 2C20.7614 2 23 4.2386 23 7C23 9.7614 20.7614 12 18 12C15.2386 12 13 9.7614 13 7C13 4.2386 15.2386 2 18 2Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 3L5 3C3.3431 3 2 4.3431 2 6L2 14C2 15.6569 3.3431 17 5 17L19 17C20.2713 17 21.4046 16.1986 21.8284 15M12 17L12 21M8 21L16 21M18 3C20.2091 3 22 4.7909 22 7C22 9.2091 20.2091 11 18 11C15.7909 11 14 9.2091 14 7C14 4.7909 15.7909 3 18 3Z"/>
      <path d="M18 6C18.5523 6 19 6.4477 19 7C19 7.5523 18.5523 8 18 8C17.4477 8 17 7.5523 17 7C17 6.4477 17.4477 6 18 6Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

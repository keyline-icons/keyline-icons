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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5 2L10 2C10.5523 2 11 2.4477 11 3L11 12C11 13.1046 11.8954 14 13 14L21.8284 14C22.1531 14 22.4575 14.1576 22.6449 14.4226C22.8324 14.6877 22.8794 15.0273 22.7712 15.3333C22.2062 16.9315 20.6951 18 19 18L13 18L13 20L16 20C16.5523 20 17 20.4477 17 21C17 21.5523 16.5523 22 16 22L8 22C7.4477 22 7 21.5523 7 21C7 20.4477 7.4477 20 8 20L11 20L11 18L5 18C2.7909 18 1 16.2091 1 14L1 6C1 3.7909 2.7909 2 5 2ZM18 2C20.7614 2 23 4.2386 23 7C23 9.7614 20.7614 12 18 12C15.2386 12 13 9.7614 13 7C13 4.2386 15.2386 2 18 2ZM18 5.5C17.1716 5.5 16.5 6.1716 16.5 7C16.5 7.8284 17.1716 8.5 18 8.5C18.8284 8.5 19.5 7.8284 19.5 7C19.5 6.1716 18.8284 5.5 18 5.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}

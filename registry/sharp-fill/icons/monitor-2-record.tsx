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
      <path d="M2 2L11 2L11 14L23 14L23 17C23 17.5523 22.5523 18 22 18L13 18L13 20L17 20L17 22L7 22L7 20L11 20L11 18L2 18C1.4477 18 1 17.5523 1 17L1 3C1 2.4477 1.4477 2 2 2ZM18 2C20.7614 2 23 4.2386 23 7C23 9.7614 20.7614 12 18 12C15.2386 12 13 9.7614 13 7C13 4.2386 15.2386 2 18 2ZM18 5.5C17.1716 5.5 16.5 6.1716 16.5 7C16.5 7.8284 17.1716 8.5 18 8.5C18.8284 8.5 19.5 7.8284 19.5 7C19.5 6.1716 18.8284 5.5 18 5.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}

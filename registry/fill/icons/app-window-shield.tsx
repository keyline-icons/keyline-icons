import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function AppWindowShield({ size = 24, ...props }: IconProps) {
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
      <path d="M11 21H6C4.343 21 3 19.6569 3 18V6C3 4.3432 4.343 3 6 3H18C19.657 3 21 4.3432 21 6V9"/>
      <path d="M8 7C8 7.5523 7.552 8 7 8C6.448 8 6 7.5523 6 7C6 6.4477 6.448 6 7 6C7.552 6 8 6.4477 8 7ZM12 7C12 7.5523 11.552 8 11 8C10.448 8 10 7.5523 10 7C10 6.4477 10.448 6 11 6C11.552 6 12 6.4477 12 7ZM16 7C16 7.5523 15.552 8 15 8C14.448 8 14 7.5523 14 7C14 6.4477 14.448 6 15 6C15.552 6 16 6.4477 16 7ZM16.4961 11.591C17.0737 11.1363 17.9263 11.1363 18.5039 11.591L18.623 11.6955L18.7891 11.8458C19.2045 12.1974 19.8231 12.5514 20.6006 12.6437C21.2822 12.7246 21.9996 13.2847 22 14.1671L22 16.8751C22 17.6801 21.8822 18.6617 21.3057 19.508L21.1836 19.6749C20.5713 20.4667 19.5936 21.3651 18.208 21.8742C17.7513 22.0419 17.2487 22.0419 16.792 21.8742C15.4065 21.3651 14.4286 20.4668 13.8164 19.6749C13.1345 18.793 13 17.7337 13 16.8751L13 14.1671C13.0004 13.2847 13.7178 12.7246 14.3994 12.6437L14.5635 12.6193C15.3723 12.4818 15.995 12.0659 16.377 11.6955L16.4961 11.591Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Whale({ size = 24, ...props }: IconProps) {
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
      <path d="M5.6281 7.3833C6.3703 6.628 7.2489 5.8669 7.9669 5.4C8.2015 5.2475 8.9291 4.8391 9.5 4.53C9.0162 6.3741 8.5149 8.4437 7.9669 9.8C7.4728 11.0231 8.7635 12.0756 10.2041 12.6C12.4875 13.4311 14.0697 10.4 16.3054 10.4C19.3645 10.4 22 12.6338 22 15.6C22 18.8055 18.9015 21 15.4919 21C9.5913 21 4.6243 16.6411 3.5943 10.8C3.2971 9.1144 2.7455 6.7687 2 4.75C2.4918 4.9914 3.1632 5.318 3.2893 5.4C4.0073 5.8669 4.8859 6.628 5.6281 7.3833ZM12.4581 3L13.4581 3C15.3573 3 16.9156 4.5117 16.9156 6.4M21.373 3L20.373 3C18.4738 3 16.9156 4.5117 16.9156 6.4"/>
      <path d="M18.5257 15.4C18.5257 15.9523 18.078 16.4 17.5257 16.4C16.9734 16.4 16.5257 15.9523 16.5257 15.4C16.5257 14.8477 16.9734 14.4 17.5257 14.4C18.078 14.4 18.5257 14.8477 18.5257 15.4Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

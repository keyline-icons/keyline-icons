import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Moonrise({ size = 24, ...props }: IconProps) {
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
      <path d="M12.9497 16.95C11.6841 18.215 9.9327 19 8 19C4.134 19 1 15.866 1 12C1 8.134 4.134 5 8 5C8.5523 5 9 5.448 9 6C9 6.227 8.9227 6.447 8.7809 6.625C7.7404 7.925 7.8442 9.8 9.022 10.978C10.1997 12.156 12.0747 12.26 13.3753 11.219C13.5526 11.077 13.7729 11 14 11C14.5523 11 15 11.448 15 12C15 13.933 14.2154 15.684 12.9497 16.95Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M18 9V2M21.5 5.5L18 2L14.5 5.5M2 22H22"/>
    </svg>
  )
}

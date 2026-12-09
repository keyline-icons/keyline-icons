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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12.95 16.95C11.684 18.215 9.933 19 8 19C4.134 19 1 15.866 1 12C1 8.134 4.134 5 8 5C8.552 5 9 5.448 9 6C9 6.227 8.923 6.447 8.781 6.625C7.74 7.925 7.844 9.8 9.022 10.978C10.2 12.156 12.075 12.26 13.375 11.219C13.553 11.077 13.773 11 14 11C14.552 11 15 11.448 15 12C15 13.933 14.215 15.684 12.95 16.95Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M18 10V2M21.793 5.793L18 2L14.207 5.793M1 22H23"/>
    </svg>
  )
}

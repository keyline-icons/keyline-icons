import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TerminalRecord({ size = 24, ...props }: IconProps) {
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
      <path d="M2 5L8.5571 10.6204C8.7899 10.8199 8.7899 11.1801 8.5571 11.3796L2 17M18 19L11 19"/>
      <path d="M18 4C20.7614 4 23 6.2386 23 9C23 11.7614 20.7614 14 18 14C15.2386 14 13 11.7614 13 9C13 6.2386 15.2386 4 18 4ZM18 7.5C17.1716 7.5 16.5 8.1716 16.5 9C16.5 9.8284 17.1716 10.5 18 10.5C18.8284 10.5 19.5 9.8284 19.5 9C19.5 8.1716 18.8284 7.5 18 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}

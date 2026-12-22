import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Bulldozer({ size = 24, ...props }: IconProps) {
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
      <path d="M15.0004 11.5L6.25 11.5C3.9028 11.5 2 13.4028 2 15.75C2 18.0972 3.9028 20 6.25 20L17.3872 20M1 4L10.6 4M4 4L4 12.1444M8.6 4L9.6 7L15.841 7M16.8 5C18.1333 5 19.4667 5 20.8 5L21.8 5C20.7134 7.0435 20 9.2844 20 11.6C20 14.5398 20.3977 17.5326 22 20C20.4624 20 18.9248 20 17.3872 20C15.7684 17.5072 15 14.572 15 11.6C15 9.2788 15.6215 6.9998 16.8 5Z"/>
      <path d="M7.75 15.75C7.75 16.3023 7.3023 16.75 6.75 16.75C6.1977 16.75 5.75 16.3023 5.75 15.75C5.75 15.1977 6.1977 14.75 6.75 14.75C7.3023 14.75 7.75 15.1977 7.75 15.75ZM12.25 15.75C12.25 16.3023 11.8023 16.75 11.25 16.75C10.6977 16.75 10.25 16.3023 10.25 15.75C10.25 15.1977 10.6977 14.75 11.25 14.75C11.8023 14.75 12.25 15.1977 12.25 15.75Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}

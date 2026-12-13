import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FolderLock({ size = 24, ...props }: IconProps) {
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
      <path d="M13 16C13 14.8954 13.8954 14 15 14L20 14C21.1046 14 22 14.8954 22 16L22 19C22 20.1046 21.1046 21 20 21L15 21C13.8954 21 13 20.1046 13 19L13 16Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 20L6 20C4.3431 20 3 18.6569 3 17L3 7C3 5.3431 4.3431 4 6 4L8.6716 4C9.202 4 9.7107 4.2107 10.0858 4.5858L11.4142 5.9142C11.7893 6.2893 12.298 6.5 12.8284 6.5L18 6.5C18.9328 6.5 19.7662 6.9257 20.3167 7.5953M14 16C14 15.4477 14.4477 15 15 15L20 15C20.5523 15 21 15.4477 21 16L21 19C21 19.5523 20.5523 20 20 20L15 20C14.4477 20 14 19.5523 14 19L14 16ZM15.5 15L15.5 13C15.5 11.8954 16.3954 11 17.5 11C18.6046 11 19.5 11.8954 19.5 13L19.5 15"/>
    </svg>
  )
}

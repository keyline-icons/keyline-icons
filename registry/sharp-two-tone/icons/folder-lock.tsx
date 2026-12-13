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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M13 15C13 14.4477 13.4477 14 14 14L21 14C21.5523 14 22 14.4477 22 15L22 20C22 20.5523 21.5523 21 21 21L14 21C13.4477 21 13 20.5523 13 20L13 15Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M11 20L3 20L3 4L9.5 4L12 6.5L21 6.5L21 8.5M14 15L21 15L21 20L14 20L14 15ZM15.5 15L15.5 13C15.5 11.8954 16.3954 11 17.5 11C18.6046 11 19.5 11.8954 19.5 13L19.5 15"/>
    </svg>
  )
}

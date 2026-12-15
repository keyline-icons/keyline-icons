import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GlassCircle({ size = 24, ...props }: IconProps) {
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
      <path d="M5 1L13 1C15.2091 1 17 2.7909 17 5L17 13C17 15.2091 15.2091 17 13 17L5 17C2.7909 17 1 15.2091 1 13L1 5C1 2.7909 2.7909 1 5 1Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M23 14.5C23 19.1944 19.1944 23 14.5 23C9.8056 23 6 19.1944 6 14.5C6 9.8056 9.8056 6 14.5 6C19.1944 6 23 9.8056 23 14.5ZM15 11.3377L15 13C15 14.1046 14.1046 15 13 15L11.3377 15C10.7854 15 10.3377 15.4477 10.3377 16C10.3377 16.5523 10.7854 17 11.3377 17L13 17C15.2091 17 17 15.2091 17 13L17 11.3377C17 10.7854 16.5523 10.3377 16 10.3377C15.4477 10.3377 15 10.7854 15 11.3377Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}

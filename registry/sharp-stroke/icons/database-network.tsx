import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function DatabaseNetwork({ size = 24, ...props }: IconProps) {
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
      <path d="M18 4C18 5.1046 15.3138 6 12 6C8.6862 6 6 5.1046 6 4C6 2.8954 8.6862 2 12 2C15.3138 2 18 2.8954 18 4ZM6 4V15C6 16.1046 8.6862 17 12 17C15.3138 17 18 16.1046 18 15V4M6 9.5C6 10.6046 8.6862 11.5 12 11.5C15.3138 11.5 18 10.6046 18 9.5M12 17L12 21.5M2 21.5L22 21.5"/>
      <path d="M12 20C12.8284 20 13.5 20.6716 13.5 21.5C13.5 22.3284 12.8284 23 12 23C11.1716 23 10.5 22.3284 10.5 21.5C10.5 20.6716 11.1716 20 12 20Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

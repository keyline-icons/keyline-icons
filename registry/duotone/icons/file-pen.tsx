import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilePen({ size = 24, ...props }: IconProps) {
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
      <path d="M20 8L14 2L8 2C5.7909 2 4 3.7909 4 6L4 18C4 19.9489 5.3938 21.5723 7.239 21.9277M14 2L14 5C14 6.6569 15.3431 8 17 8L20 8" strokeOpacity="0.4"/>
      <path d="M13.7991 15.177L15.8787 13.097C16.4413 12.535 17.2043 12.219 18 12.219C19.6569 12.219 21 13.562 21 15.219C21 16.014 20.684 16.777 20.1213 17.34L15.9621 21.499C15.7978 21.663 15.5971 21.788 15.3754 21.862L12.1938 22.922C11.6089 23.117 11.0289 22.93 10.6588 22.56C10.2887 22.19 10.1016 21.61 10.2965 21.025L11.3571 17.843C11.4309 17.622 11.5546 17.421 11.7195 17.256L13.7991 15.177Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

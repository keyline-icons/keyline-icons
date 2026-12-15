import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GlobeCursor({ size = 24, ...props }: IconProps) {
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
      <path d="M12 1C17.6877 1 22.4374 5.3359 22.9545 11L16.9658 11C16.7774 8.2182 15.8031 5.4794 14.0649 3L9.9351 3C8.1969 5.4793 7.2226 8.2182 7.0342 11L3 11L3 13L7.0342 13C7.2658 16.4205 8.6858 19.7761 11.2529 22.6641L11.543 22.9905C5.5621 22.7418 0.878 17.7562 1.0024 11.7715C1.1267 5.7867 6.0139 1 12 1ZM17.0074 22.3215L14.925 16.1884C14.6562 15.3966 15.42 14.6442 16.2077 14.925L22.3358 17.1095C23.1713 17.4073 23.2342 18.5648 22.4358 18.9514L20.1351 20.0656L18.8342 22.4751C18.4194 23.2434 17.2881 23.1483 17.0074 22.3215ZM12 3.5727C13.7798 5.8833 14.7563 8.4355 14.9575 11.0002L9.0425 11.0002C9.2437 8.4355 10.2202 5.8833 12 3.5727Z" fill="currentColor"/>
    </svg>
  )
}

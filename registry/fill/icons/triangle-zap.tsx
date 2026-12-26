import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TriangleZap({ size = 24, ...props }: IconProps) {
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
      <path d="M8.7328 3.8869C10.2061 1.3716 13.7947 1.3715 15.268 3.8869L22.4623 16.172C23.9502 18.7134 22.1759 21.9998 19.1947 22.0002L4.8061 22.0002C1.8245 22.0001 0.0502 18.7136 1.5385 16.172ZM13.2932 9.5376C13.3956 9.377 13.45 9.1905 13.45 9C13.45 8.4477 13.0023 8 12.45 8C12.1084 8 11.7904 8.1744 11.6068 8.4624L9.0568 12.4624C8.9544 12.623 8.9 12.8095 8.9 13C8.9 13.5523 9.3477 14 9.9 14L12.2766 14L10.7068 16.4624C10.6044 16.623 10.55 16.8095 10.55 17C10.55 17.5523 10.9977 18 11.55 18C11.8916 18 12.2096 17.8256 12.3932 17.5376L14.9432 13.5376C15.0456 13.377 15.1 13.1905 15.1 13C15.1 12.4477 14.6523 12 14.1 12L11.7234 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}

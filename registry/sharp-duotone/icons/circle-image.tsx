import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleImage({ size = 24, ...props }: IconProps) {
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
      <path d="M12 1C18.0751 1 23 5.9249 23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M20.043 16.043C18.5622 18.9831 15.5166 21 12 21C8.7459 21 5.8952 19.273 4.3144 16.6856L9 12L13 16L17 13L20.043 16.043ZM9 6C9.8284 6 10.5 6.6716 10.5 7.5C10.5 8.3284 9.8284 9 9 9C8.1716 9 7.5 8.3284 7.5 7.5C7.5 6.6716 8.1716 6 9 6Z" fill="currentColor"/>
    </svg>
  )
}

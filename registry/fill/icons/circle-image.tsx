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
      <path d="M12 1C18.0751 1 23 5.9249 23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1ZM20.043 16.043L17.9199 13.9199C17.3921 13.3921 16.5564 13.3327 15.9592 13.7806L14.0408 15.2194C13.4436 15.6673 12.6079 15.6079 12.0801 15.0801L10.0607 13.0607C9.4749 12.4749 8.5251 12.4749 7.9393 13.0607L4.3144 16.6856C5.8952 19.273 8.7459 21 12 21C15.5166 21 18.5622 18.9831 20.043 16.043ZM9 6C8.1716 6 7.5 6.6716 7.5 7.5C7.5 8.3284 8.1716 9 9 9C9.8284 9 10.5 8.3284 10.5 7.5C10.5 6.6716 9.8284 6 9 6Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}

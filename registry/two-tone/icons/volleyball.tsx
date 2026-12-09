import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Volleyball({ size = 24, ...props }: IconProps) {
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
      <path d="M23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1C18.0751 1 23 5.9249 23 12Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22 12C22 17.5228 17.5228 22 12 22C6.4772 22 2 17.5228 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12ZM12 12C11.0843 13.507 10.6 15.2366 10.6 17C10.6 18.7634 11.0843 20.493 12 22M8.7865 8.5424C6.9767 10.9909 6 13.9553 6 17C6 18.1019 6.128 19.2 6.3814 20.2723M12 12C10.3101 8.9154 7.0728 6.9976 3.5556 6.9976C3.4836 6.9976 3.4117 6.9984 3.3397 7M16.6011 10.9458C14.9301 7.1082 11.6542 4.201 7.6453 2.998M12 12C12.0719 12.0016 12.1439 12.0024 12.2158 12.0024C15.733 12.0024 18.9704 10.0846 20.6603 7M10.6124 16.5118C11.1447 16.5722 11.6801 16.6024 12.2158 16.6024C15.8431 16.6024 19.3334 15.2171 21.9733 12.7297"/>
    </svg>
  )
}

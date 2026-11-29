import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CircleVolumeLow({ size = 24, ...props }: IconProps) {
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
      <path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z"/>
      <path d="M6.5 11C6.5 10.4477 6.9477 10 7.5 10L7.9059 10C8.2721 10 8.609 9.7998 8.7841 9.4782L10.1218 7.0218C10.6174 6.1116 12 6.4636 12 7.5L12 16.5C12 17.5364 10.6174 17.8884 10.1218 16.9782L8.7841 14.5218C8.609 14.2002 8.2721 14 7.9059 14L7.5 14C6.9477 14 6.5 13.5523 6.5 13ZM16 8.2251C16.9634 9.2459 17.5 10.5964 17.5 12C17.5 13.4036 16.9634 14.7541 16 15.7749"/>
    </svg>
  )
}

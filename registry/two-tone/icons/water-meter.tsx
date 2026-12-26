import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WaterMeter({ size = 24, ...props }: IconProps) {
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
      <path d="M14.8284 21.8284C14.1057 22.5512 13.1043 23 12 23C9.7908 23 8 21.2092 8 19C8 18.1346 8.2807 17.2924 8.8 16.6L10.8571 13.8571C11.1271 13.4974 11.5503 13.2857 12 13.2857C12.4497 13.2857 12.8729 13.4974 13.1426 13.8567L15.2 16.6C15.7193 17.2924 16 18.1346 16 19C16 20.1043 15.5512 21.1057 14.8284 21.8284Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4.3396 18.4279C2.8283 16.6269 2 14.351 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12C22 14.351 21.1717 16.6269 19.6604 18.4279M14.4 17.2C14.7895 17.7193 15 18.3509 15 19C15 20.6569 13.6569 22 12 22C10.3431 22 9 20.6569 9 19C9 18.3509 9.2105 17.7193 9.6 17.2L11.6571 14.4571C11.7381 14.3492 11.8651 14.2857 12 14.2857C12.1349 14.2857 12.2619 14.3492 12.3429 14.4571L14.4 17.2ZM12.25 10.25L15.4258 7.0742"/>
    </svg>
  )
}

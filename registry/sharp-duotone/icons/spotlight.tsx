import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Spotlight({ size = 24, ...props }: IconProps) {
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
      <path d="M18.6802 15.93C19.5528 16.2208 20.3311 16.5892 20.9117 17.0468C21.205 17.278 21.4721 17.5508 21.6694 17.8722C21.8705 18.1999 22 18.5809 22 19C22 19.4191 21.8705 19.8001 21.6694 20.1278C21.4721 20.4492 21.205 20.722 20.9117 20.9532C20.3311 21.4108 19.5528 21.7792 18.6802 22.07C16.9247 22.6552 14.5629 23 12 23C9.4371 23 7.0753 22.6552 5.3198 22.07C4.4472 21.7792 3.6689 21.4108 3.0883 20.9532C2.795 20.722 2.5279 20.4492 2.3306 20.1278C2.1295 19.8001 2 19.4191 2 19C2 18.5809 2.1295 18.1999 2.3306 17.8722C2.5279 17.5508 2.795 17.278 3.0883 17.0468C3.6689 16.5892 4.4472 16.2208 5.3198 15.93C7.0753 15.3448 9.4371 15 12 15C14.5629 15 16.9247 15.3448 18.6802 15.93Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 8L8 8C7.4477 8 7 7.5523 7 7C7 6.8845 7.02 6.7699 7.0591 6.6613L8.8591 1.6613C9.0019 1.2645 9.3783 1 9.8 1L14.2 1C14.6217 1 14.9981 1.2645 15.1409 1.6613L16.9409 6.6613C16.98 6.7699 17 6.8845 17 7C17 7.5523 16.5523 8 16 8L12 8Z" fill="currentColor" stroke="none"/>
      <path d="M7.75 10.35L3.8432 17.7321M16.25 10.35L20.1568 17.7321"/>
    </svg>
  )
}

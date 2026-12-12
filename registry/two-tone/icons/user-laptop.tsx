import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function UserLaptop({ size = 24, ...props }: IconProps) {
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
      <path d="M14.7489 22L11 22C10.4477 22 10 21.5523 10 21C10 20.8801 10.0216 20.7612 10.0637 20.6489L12.577 13.9467C13.0161 12.7757 14.1354 12 15.386 12L19.9978 12C21.0443 12 21.9338 12.5267 22.4636 13.2912C22.9934 14.0557 23.1743 15.0734 22.8068 16.0533L21.3068 20.0533C20.8677 21.2243 19.7484 22 18.4978 22L14.7489 22Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M9 3C10.6569 3 12 4.3431 12 6C12 7.6569 10.6569 9 9 9C7.3431 9 6 7.6569 6 6C6 4.3431 7.3431 3 9 3ZM4 21L3 21C2.4477 21 2 20.5523 2 20L2 19C2 15.6863 4.6863 13 8 13L9 13M8 21L11 21M11 21L13.5133 14.2978C13.8061 13.5171 14.5523 13 15.386 13L19.9978 13C21.3942 13 22.3608 14.3947 21.8705 15.7022L20.3705 19.7022C20.0777 20.4829 19.3315 21 18.4978 21L11 21Z"/>
    </svg>
  )
}

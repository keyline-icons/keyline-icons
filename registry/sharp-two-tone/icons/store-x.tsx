import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function StoreX({ size = 24, ...props }: IconProps) {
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
      <path d="M4 22L12 22C12.5523 22 13 21.5523 13 21L13 20L9 20L9 15L13 15L13 12L21 12L21 10.6623C22.2214 10.0829 23 8.8519 23 7.5L23 6C23 5.7661 22.918 5.5395 22.7682 5.3598L20.2682 2.3598C20.0782 2.1318 19.7968 2 19.5 2L4.5 2C4.2032 2 3.9218 2.1318 3.7318 2.3598L1.2318 5.3598C1.082 5.5395 1 5.7661 1 6L1 7.5C1 8.8519 1.7786 10.0829 3 10.6623L3 21C3 21.5523 3.4477 22 4 22Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 7.5L2 6L4.5 3L19.5 3L22 6L22 7.5C22 8.8807 20.8807 10 19.5 10C18.1193 10 17 8.8807 17 7.5C17 8.8807 15.8807 10 14.5 10C13.1193 10 12 8.8807 12 7.5C12 8.8807 10.8807 10 9.5 10C8.1193 10 7 8.8807 7 7.5C7 8.8807 5.8807 10 4.5 10C3.1193 10 2 8.8807 2 7.5ZM4 10L4 21L13 21M20 10L20 12M8 21L8 14L13 14M7 7.5L7 6M12 7.5L12 6M17 7.5L17 6M15.7071 14.7071L22.2929 21.2929M22.2929 14.7071L15.7071 21.2929"/>
    </svg>
  )
}

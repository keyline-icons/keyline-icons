import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ListTimeline({ size = 24, ...props }: IconProps) {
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
      <path d="M8 5.5C8 7.433 6.433 9 4.5 9C2.567 9 1 7.433 1 5.5C1 3.567 2.567 2 4.5 2C6.433 2 8 3.567 8 5.5ZM8 18.5C8 20.433 6.433 22 4.5 22C2.567 22 1 20.433 1 18.5C1 16.567 2.567 15 4.5 15C6.433 15 8 16.567 8 18.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 3.5L22 3.5M12 7.5L18 7.5M12 16.5L22 16.5M12 20.5L18 20.5" strokeOpacity="0.4"/>
      <path d="M4.5 3C5.8807 3 7 4.1193 7 5.5C7 6.8807 5.8807 8 4.5 8C3.1193 8 2 6.8807 2 5.5C2 4.1193 3.1193 3 4.5 3ZM4.5 16C5.8807 16 7 17.1193 7 18.5C7 19.8807 5.8807 21 4.5 21C3.1193 21 2 19.8807 2 18.5C2 17.1193 3.1193 16 4.5 16ZM4.5 8L4.5 16"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function TruckTow({ size = 24, ...props }: IconProps) {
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
      <path d="M13 13L3 13C2.4537 13 1.9466 13.225 1.5858 13.5858C1.225 13.9466 1 14.4537 1 15L1 19C1 19.5463 1.225 20.0534 1.5858 20.4142C1.9466 20.775 2.4537 21 3 21L21 21C21.5463 21 22.0534 20.775 22.4142 20.4142C22.775 20.0534 23 19.5463 23 19L23 14C23 13.2048 22.6837 12.441 22.1213 11.8787L19.1213 8.8787C18.559 8.3163 17.7952 8 17 8L15 8C14.4537 8 13.9466 8.225 13.5858 8.5858C13.225 8.9466 13 9.4537 13 10Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M14 20L14 10C14 9.4477 14.4477 9 15 9L17 9C17.5304 9 18.0391 9.2107 18.4142 9.5858L21.4142 12.5858C21.7893 12.9609 22 13.4696 22 14L22 19C22 19.5523 21.5523 20 21 20L19 20M14 14L3 14C2.4477 14 2 14.4477 2 15L2 19C2 19.5523 2.4477 20 3 20L5 20M9 20L15 20M9 20C9 21.1046 8.1046 22 7 22C5.8954 22 5 21.1046 5 20C5 18.8954 5.8954 18 7 18C8.1046 18 9 18.8954 9 20ZM19 20C19 21.1046 18.1046 22 17 22C15.8954 22 15 21.1046 15 20C15 18.8954 15.8954 18 17 18C18.1046 18 19 18.8954 19 20ZM14 12L7.9245 2.2359C7.8066 2.0463 7.5773 1.9579 7.3626 2.0193C7.148 2.0806 7 2.2768 7 2.5L7 7.4M7 7.4C7 8.7807 5.8807 9.9 4.5 9.9C3.1193 9.9 2 8.7807 2 7.4L2 6.6"/>
    </svg>
  )
}

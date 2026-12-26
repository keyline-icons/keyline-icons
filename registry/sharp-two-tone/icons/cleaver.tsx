import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cleaver({ size = 24, ...props }: IconProps) {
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
      <path d="M7.4196 10.1259L13.6201 2.3753C13.8099 2.1381 14.0972 2 14.401 2C14.6281 2 14.8484 2.0773 15.0257 2.2191L22.6247 8.2983C22.8619 8.4881 23 8.7754 23 9.0792C23 9.138 22.9948 9.1967 22.9845 9.2547C22.1907 13.7081 18.9045 17.8158 14.734 19.5678C14.6114 19.6193 14.4797 19.6458 14.3467 19.6458C14.1196 19.6458 13.8993 19.5685 13.722 19.4267L10.0274 16.471L5.9044 21.6247C5.7146 21.8619 5.4273 22 5.1235 22C4.8964 22 4.6761 21.9227 4.4988 21.7809L1.3753 19.2821C1.1381 19.0923 1 18.805 1 18.5012C1 18.2741 1.0773 18.0538 1.2191 17.8765Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M2 18.5012L14.401 3L22 9.0792C21.2658 13.1986 18.2044 17.0252 14.3467 18.6458L9.8712 15.0654L5.1235 21ZM6.7477 12.5666L9.8712 15.0654"/>
      <path d="M16.0257 8.6223C16.0257 9.1745 15.578 9.6223 15.0257 9.6223C14.4734 9.6223 14.0257 9.1745 14.0257 8.6223C14.0257 8.07 14.4734 7.6223 15.0257 7.6223C15.578 7.6223 16.0257 8.07 16.0257 8.6223Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

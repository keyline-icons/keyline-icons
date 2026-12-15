import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MegaphoneOff({ size = 24, ...props }: IconProps) {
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
      <path d="M13 11L13 15C13 15.5523 12.5523 16 12 16L11 16L11 21C11 21.5523 10.5523 22 10 22L8 22C6.4918 22 5.6036 20.8992 5.1387 19.6646C5.0662 19.4721 5.0009 19.2695 4.9422 19.0578L13 11ZM21.7738 2.2262C22.0863 2.3781 22.4344 2.6602 22.6238 2.9227C22.8353 3.2157 23 3.7097 23 4.071L23 17.429C23 17.7903 22.8353 18.2843 22.6238 18.5773C22.4198 18.86 22.0318 19.1654 21.7024 19.3064C21.3878 19.441 20.9153 19.5228 20.5561 19.4926C20.2048 19.4643 19.7518 19.3144 19.4611 19.1284C19.4561 19.1252 19.4512 19.122 19.4463 19.1187C18.2436 18.3189 16.9513 17.5008 15.6031 16.9179L14.98 16.6485L14.98 9.02L21.7738 2.2262ZM6.6402 17.3598C6.7251 17.9923 6.8488 18.5298 7.0107 18.96C7.3459 19.8502 7.7084 20 8 20L9 20L9 16L8 16L6.6402 17.3598ZM4.3431 16L2 16C1.4477 16 1 15.5523 1 15L1 6.5C1 5.9477 1.4477 5.5 2 5.5L12 5.5C12.5523 5.5 13 5.9477 13 6.5L13 7.3431L4.3431 16Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M22.2929 1.7071L1.7071 22.2929"/>
    </svg>
  )
}

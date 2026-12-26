import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxOff({ size = 24, ...props }: IconProps) {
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
      <path d="M19.5315 19.5315L13.3613 22.6734C12.9396 22.8881 12.4732 23 12 23C11.5268 23 11.0604 22.8881 10.6387 22.6734L2.6387 18.5997C1.6332 18.0877 1 17.0547 1 15.9263L1 8.0737C1 6.9453 1.6332 5.9123 2.6387 5.4003L4.4685 4.4685Z" fill="currentColor" stroke="none"/>
      <path d="M18.1413 13.8987L15.0262 10.7836C14.8387 10.5961 14.7333 10.3417 14.7333 10.0765C14.7333 9.7021 14.9425 9.359 15.2753 9.1876L21.2336 6.1177C21.3752 6.0447 21.5323 6.0066 21.6916 6.0066C22.035 6.0066 22.3543 6.1828 22.5375 6.4732C22.8339 6.9434 23 7.4961 23 8.0737L23 15.9263C23 16.1196 22.9814 16.3104 22.9454 16.4967C22.8544 16.967 22.4426 17.3067 21.9636 17.3067C21.6984 17.3067 21.444 17.2013 21.2565 17.0138Z" fill="currentColor" stroke="none"/>
      <path d="M15.7333 10.0765L21.6916 7.0066M12 12L12 22M8.9603 3.3035L11.0925 2.2178C11.6627 1.9274 12.3373 1.9274 12.9075 2.2178L20.9075 6.2914C21.5779 6.6328 22 7.3214 22 8.0737L22 15.9263C22 16.0555 21.9876 16.1827 21.9636 16.3067M18.7879 18.7879L12.9075 21.7822C12.3373 22.0726 11.6627 22.0726 11.0925 21.7822L3.0925 17.7086C2.4221 17.3672 2 16.6786 2 15.9263L2 8.0737C2 7.3214 2.4221 6.6328 3.0925 6.2914L5.2121 5.2121M2 2L22 22"/>
    </svg>
  )
}

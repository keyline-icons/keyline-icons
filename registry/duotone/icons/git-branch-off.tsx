import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GitBranchOff({ size = 24, ...props }: IconProps) {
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
      <path d="M18 22C20.2091 22 22 20.2091 22 18C22 15.7909 20.2091 14 18 14C16.1495 14 14.5924 15.2567 14.1357 16.9632C13.1773 16.8793 12.3559 16.6565 11.6421 16.339C10.7224 15.93 9.9768 15.3609 9.363 14.6947C8.9887 14.2886 8.3561 14.2628 7.9499 14.637C7.5438 15.0113 7.518 15.6439 7.8922 16.0501C8.6706 16.8947 9.6443 17.6394 10.8294 18.1665C11.7904 18.5939 12.8874 18.8762 14.1179 18.9677C14.5506 20.7093 16.1246 22 18 22ZM7.1008 9.8466C8.7746 9.3685 10 7.8273 10 6C10 3.7909 8.2091 2 6 2C3.7909 2 2 3.7909 2 6C2 7.8638 3.2748 9.4299 5 9.874L5 12.3431C5 12.8954 5.4477 13.3431 6 13.3431C6.4213 13.3431 6.7817 13.0826 6.929 12.7139C7.4189 12.5186 7.676 11.9718 7.5055 11.466C7.315 10.9004 7.1834 10.3466 7.1008 9.8466ZM5 18L5 21C5 21.5523 5.4477 22 6 22C6.5523 22 7 21.5523 7 21L7 18C7 17.4477 6.5523 17 6 17C5.4477 17 5 17.4477 5 18Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M22 2L2 22"/>
    </svg>
  )
}

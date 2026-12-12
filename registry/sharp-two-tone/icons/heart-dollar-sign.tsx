import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HeartDollarSign({ size = 24, ...props }: IconProps) {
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
      <path d="M11.3505 21.7604C6.8469 17.9139 1 14.3082 1 8.75C1 5.1476 4.2844 2 8 2C9.4261 2 10.8308 2.479 12 3.2568C13.1692 2.479 14.5739 2 16 2C19.4551 2 22.5374 4.7217 22.9526 8L13 8L13 20.3972L11.6311 22L11.3505 21.7604Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12.2805 21.2396L12 21C7.4376 17.1033 2 13.75 2 8.75C2 5.5743 4.6862 3 8 3C9.5 3 10.8426 3.5459 12 4.5C13.1574 3.5459 14.5 3 16 3C18.6771 3 20.9445 4.6801 21.7171 7L21.9449 7.6841M22.5 12L18 12C16.8954 12 16 12.8954 16 14C16 15.1046 16.8954 16 18 16L20 16C21.1046 16 22 16.8954 22 18C22 19.1046 21.1046 20 20 20L15.5 20M19 10L19 12M19 20L19 22"/>
    </svg>
  )
}

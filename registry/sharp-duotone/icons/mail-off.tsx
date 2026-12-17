import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MailOff({ size = 24, ...props }: IconProps) {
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
      <path d="M21 21L2 21C1.4477 21 1 20.5523 1 20L1 9.1774C1 8.6251 1.4477 8.1774 2 8.1774C2.135 8.1774 2.2685 8.2047 2.3926 8.2577L10.8263 11.8879C11.1812 12.0995 11.5868 12.2113 12 12.2113C12.0677 12.2113 12.1352 12.2083 12.2023 12.2023L21 21ZM8.8672 8.8672L1.6046 5.7411C1.2377 5.5832 1 5.222 1 4.8226L1 4C1 3.4477 1.4477 3 2 3L3 3L8.8672 8.8672ZM14.8313 11.1744L21.6074 8.2577C21.7315 8.2047 21.865 8.1774 22 8.1774C22.5523 8.1774 23 8.6251 23 9.1774L23 19.3431L14.8313 11.1744ZM6.6569 3L22 3C22.5523 3 23 3.4477 23 4L23 4.8226C23 5.222 22.7623 5.5832 22.3954 5.7411L13.3091 9.6522L6.6569 3Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}

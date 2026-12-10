import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CloudPlay({ size = 24, ...props }: IconProps) {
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
      <path d="M5 16.874C3.2748 16.4299 2 14.8638 2 13C2 10.7909 3.7909 9 6 9C6 5.6863 8.6863 3 12 3C15.3137 3 18 5.6863 18 9C20.2091 9 22 10.7909 22 13C22 14.8638 20.7252 16.4299 19 16.874" strokeOpacity="0.4"/>
      <path d="M10.5998 13.2016L14.5998 16.1998C15.1334 16.5998 15.1334 17.4002 14.5998 17.8002L10.5998 20.7984C9.9405 21.2925 9 20.8221 9 19.9982L9 14.0018C9 13.1779 9.9405 12.7075 10.5998 13.2016Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M10.5998 13.2016L14.5998 16.1998C15.1334 16.5998 15.1334 17.4002 14.5998 17.8002L10.5998 20.7984C9.9405 21.2925 9 20.8221 9 19.9982L9 14.0018C9 13.1779 9.9405 12.7075 10.5998 13.2016Z"/>
    </svg>
  )
}

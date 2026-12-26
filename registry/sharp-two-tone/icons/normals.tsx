import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Normals({ size = 24, ...props }: IconProps) {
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
      <path d="M1.4286 12.9464L2 12.6754C3.7509 11.8449 5.7677 11.7774 7.5702 12.4889C9.3727 13.2004 10.7996 14.6273 11.5111 16.4298C12.2226 18.2323 12.1551 20.2491 11.3246 22L11.0536 22.5714" strokeOpacity="0.4"/>
      <path d="M5 12L5 2M1.7071 5.2929L5 2L8.2929 5.2929M12 19L22 19M18.7071 15.7071L22 19L18.7071 22.2929M9.9497 14.0503L18 6M12.7574 6L18 6L18 11.2426"/>
    </svg>
  )
}

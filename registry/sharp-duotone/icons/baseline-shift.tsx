import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BaselineShift({ size = 24, ...props }: IconProps) {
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
      <path d="M1.928 14.6273L7 2L12.072 14.6273M4.188 9L9.812 9M1 22L23 22" strokeOpacity="0.4"/>
      <path d="M19 19L19 2M15.7071 5.2929L19 2L22.2929 5.2929"/>
    </svg>
  )
}

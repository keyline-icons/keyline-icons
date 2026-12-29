import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SwordOff({ size = 24, ...props }: IconProps) {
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
      <path d="M14.4749 14.4749L9.682 19.2678L11 20.5858L9.5858 22L6.5 18.9142L3.4142 22L2 20.5858L5.0858 17.5L2 14.4142L3.4142 13L4.7322 14.318L9.5251 9.5251ZM11.3535 7.6967L15.2803 3.77C15.3985 3.6518 15.5444 3.5651 15.7047 3.5179L20.7178 2.0403C20.8096 2.0132 20.9048 1.9995 21.0005 1.9995C21.5528 1.9995 22.0005 2.4472 22.0005 2.9995C22.0005 3.0952 21.9868 3.1904 21.9597 3.2822L20.4821 8.2953C20.4349 8.4556 20.3482 8.6015 20.23 8.7197L16.3033 12.6464Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}

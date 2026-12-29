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
      <path d="M14.4749 14.4749L8.9749 19.9749C8.7874 20.1624 8.533 20.2678 8.2678 20.2678C8.0026 20.2678 7.7482 20.1624 7.5607 19.9749L4.0251 16.4393C3.8376 16.2518 3.7322 15.9974 3.7322 15.7322C3.7322 15.467 3.8376 15.2126 4.0251 15.0251L9.5251 9.5251ZM11.3535 7.6967L15.2803 3.77C15.3985 3.6518 15.5444 3.5651 15.7047 3.5179L20.7178 2.0403C20.8096 2.0132 20.9048 1.9995 21.0005 1.9995C21.5528 1.9995 22.0005 2.4472 22.0005 2.9995C22.0005 3.0952 21.9868 3.1904 21.9597 3.2822L20.4821 8.2953C20.4349 8.4556 20.3482 8.6015 20.23 8.7197L16.3033 12.6464Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.7678 13.7678L8.2678 19.2678L4.7322 15.7322L10.2322 10.2322M2.7071 13.7071L10.2929 21.2929M6.5 17.5L2.7071 21.2929M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}

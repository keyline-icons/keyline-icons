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
      <path d="M13.7678 13.7678L8.2678 19.2678L4.7322 15.7322L10.2322 10.2322M12.0607 8.4038L15.9874 4.4771L21.0005 2.9995L19.5229 8.0126L15.5962 11.9393M2.7071 13.7071L10.2929 21.2929M6.5 17.5L2.7071 21.2929M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}

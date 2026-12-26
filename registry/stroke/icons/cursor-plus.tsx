import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CursorPlus({ size = 24, ...props }: IconProps) {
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
      <path d="M7.3184 20.5112L2.0341 3.9139C1.8602 3.3677 2.3816 2.8558 2.9268 3.0373L19.5197 8.5617C20.1361 8.7669 20.1671 9.6243 19.5672 9.8732L12.4774 12.8146C12.3157 12.8817 12.1848 13.0065 12.1107 13.1647L8.6254 20.596C8.3541 21.174 7.5121 21.1195 7.3184 20.5112ZM19 15L19 21M16 18L22 18"/>
    </svg>
  )
}

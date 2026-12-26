import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxStage({ size = 24, ...props }: IconProps) {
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
      <path d="M4.5 5.573L12 9.323L19.5 5.573L19.5 13.893L12 17.466L4.5 13.893Z" fill="currentColor" stroke="none"/>
      <path d="M12 2L19.5 5.573L19.5 13.893L12 17.466L4.5 13.893L4.5 5.573ZM4.5 5.573L12 9.323L19.5 5.573M12 9.323L12 17.466M1.4301 16.9645L12 22L22.5699 16.9645"/>
    </svg>
  )
}

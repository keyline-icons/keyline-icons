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
      <path d="M11.5699 1.0972C11.7043 1.0332 11.8512 1 12 1C12.1488 1 12.2957 1.0332 12.4301 1.0972L19.9301 4.6702C20.2782 4.8361 20.5 5.1874 20.5 5.573L20.5 13.893C20.5 14.2786 20.2782 14.6299 19.9301 14.7958L12.4301 18.3688C12.2957 18.4328 12.1488 18.466 12 18.466C11.8512 18.466 11.7043 18.4328 11.5699 18.3688L4.0699 14.7958C3.7218 14.6299 3.5 14.2786 3.5 13.893L3.5 5.573C3.5 5.1874 3.7218 4.8361 4.0699 4.6702Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M3.5 6.191L3.5 5.573C3.5 5.1874 3.7218 4.8361 4.0699 4.6702L11.5699 1.0972C11.7043 1.0332 11.8512 1 12 1C12.1488 1 12.2957 1.0332 12.4301 1.0972L19.9301 4.6702C20.2782 4.8361 20.5 5.1874 20.5 5.573L20.5 6.191L12.4472 10.2174C12.3084 10.2869 12.1552 10.323 12 10.323C11.8448 10.323 11.6916 10.2869 11.5528 10.2174Z" fill="currentColor" stroke="none"/>
      <path d="M1.4301 16.9645L12 22L22.5699 16.9645"/>
    </svg>
  )
}

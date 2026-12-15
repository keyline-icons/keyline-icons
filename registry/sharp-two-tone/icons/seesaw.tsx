import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Seesaw({ size = 24, ...props }: IconProps) {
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
      <path d="M18.8747 18.5153L12.8747 7.6869C12.6985 7.3689 12.3636 7.1716 12 7.1716C11.6364 7.1716 11.3015 7.3689 11.1253 7.6869L5.1253 18.5153C4.9537 18.8251 4.9587 19.2025 5.1384 19.5076C5.3182 19.8127 5.6459 20 6 20L18 20C18.3541 20 18.6818 19.8127 18.8616 19.5076C19.0413 19.2025 19.0463 18.8251 18.8747 18.5153Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M1.2873 11.3854L2 11.1716L22 5.1716L22.7117 4.9581M12 8.1716L18 19L6 19Z"/>
    </svg>
  )
}

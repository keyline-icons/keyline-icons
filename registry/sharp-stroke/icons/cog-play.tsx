import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CogPlay({ size = 24, ...props }: IconProps) {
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
      <path d="M12 4C16.4182 4 20 7.5818 20 12C20 16.4182 16.4182 20 12 20C7.5818 20 4 16.4182 4 12C4 7.5818 7.5818 4 12 4ZM12 4L12 1M20 12L23 12M12 20L12 23M4 12L1 12M6.711 2.85L8 5.08M16 18.94L17.289 21.17M2.837 6.71L5.069 8M18.926 16L21.158 17.29M2.842 17.29L5.074 16M18.931 8L21.163 6.71M6.711 21.17L8 18.94M16 5.08L17.289 2.85M10.2116 9L14.6383 12L10.2116 15Z"/>
    </svg>
  )
}

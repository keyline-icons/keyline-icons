import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CupTogo({ size = 24, ...props }: IconProps) {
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
      <path d="M19.6385 7L18.163 1.7304C18.0421 1.2985 17.6484 1 17.2 1L6.8 1C6.3516 1 5.9579 1.2985 5.837 1.7304L4.3615 7L3.6911 7L5.7088 22.1322C5.775 22.629 6.1988 23 6.7 23L17.3 23C17.8012 23 18.225 22.629 18.2912 22.1322L20.3089 7Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5.4 7L6.8 2L17.2 2L18.6 7M3 7L21 7M4.7 7L6.7 22L17.3 22L19.3 7M5.2333 11L18.7667 11M6.0333 17L17.9667 17M9.7444 11L10.0111 17M14.2556 11L13.9889 17"/>
    </svg>
  )
}

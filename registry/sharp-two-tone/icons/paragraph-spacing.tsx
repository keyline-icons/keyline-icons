import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ParagraphSpacing({ size = 24, ...props }: IconProps) {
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
      <path d="M12 3L13 3L21 3L22 3M12 7L13 7L17 7L18 7M12 17L13 17L21 17L22 17M12 21L13 21L17 21L18 21" strokeOpacity="0.4"/>
      <path d="M6 7L6 17M2.7071 10.2929L3 10L6 7L9 10L9.2929 10.2929M2.7071 13.7071L3 14L6 17L9 14L9.2929 13.7071"/>
    </svg>
  )
}

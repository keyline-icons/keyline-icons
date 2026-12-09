import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ContextMenu({ size = 24, ...props }: IconProps) {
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
      <path d="M14.17 7L21 7L21 21L7 21L7 14.17M10 12L18 12M10 16L18 16" strokeOpacity="0.4"/>
      <path d="M4.8296 11.499L2.0531 3.3215C2.0179 3.218 2 3.1094 2 3C2 2.4477 2.4477 2 3 2C3.1144 2 3.228 2.0197 3.3358 2.0581L11.5066 4.9708C11.9049 5.1127 12.1708 5.4899 12.1708 5.9127C12.1708 6.296 11.9517 6.6456 11.6066 6.8127L8.4421 8.3452L6.6565 11.6526C6.4819 11.9759 6.144 12.1775 5.7765 12.1775C5.3482 12.1775 4.9674 11.9046 4.8296 11.499Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}

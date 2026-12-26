import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BoxRotateLeft({ size = 24, ...props }: IconProps) {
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
      <path d="M6.25 5.7569L12 8.6319L17.75 5.7569L17.75 12.1261L12 14.883L6.25 12.1261Z" fill="currentColor" stroke="none"/>
      <path d="M12 3L17.75 5.7569L17.75 12.1261L12 14.883L6.25 12.1261L6.25 5.7569ZM6.25 5.7569L12 8.6319L17.75 5.7569M12 8.6319L12 14.883M22.2736 16.5766C19.6969 19.3004 16.1441 20.8894 12.3961 20.9945C8.6482 21.0995 5.012 19.7119 2.2868 17.1367M7.1421 16.8579L2 16.8579L2 22"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MeshTriangles({ size = 24, ...props }: IconProps) {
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
      <path d="M7.8042 3L18.0721 3L21.998 13.04L13.9318 20.9983L2.0016 16.9479L7.8042 3ZM12 11.5L7.8042 3M12 11.5L18.0721 3M12 11.5L21.998 13.04M12 11.5L13.9318 20.9983M12 11.5L2.0016 16.9479"/>
    </svg>
  )
}

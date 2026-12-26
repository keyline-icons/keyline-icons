import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BinaryTree({ size = 24, ...props }: IconProps) {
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
      <path d="M8 14C8 15.933 6.433 17.5 4.5 17.5C2.567 17.5 1 15.933 1 14C1 12.067 2.567 10.5 4.5 10.5C6.433 10.5 8 12.067 8 14ZM23 14C23 15.933 21.433 17.5 19.5 17.5C17.567 17.5 16 15.933 16 14C16 12.067 17.567 10.5 19.5 10.5C21.433 10.5 23 12.067 23 14ZM15.5 19.5C15.5 21.433 13.933 23 12 23C10.067 23 8.5 21.433 8.5 19.5C8.5 17.567 10.067 16 12 16C13.933 16 15.5 17.567 15.5 19.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M15.5 4.5C15.5 6.433 13.933 8 12 8C10.067 8 8.5 6.433 8.5 4.5C8.5 2.567 10.067 1 12 1C13.933 1 15.5 2.567 15.5 4.5Z" fill="currentColor" stroke="none"/>
      <path d="M10.4509 6.4622L6.0491 12.0378M13.5491 6.4622L17.9509 12.0378M12 7L12 17"/>
    </svg>
  )
}

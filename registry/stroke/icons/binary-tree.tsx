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
      <path d="M14.5 4.5C14.5 5.8807 13.3807 7 12 7C10.6193 7 9.5 5.8807 9.5 4.5C9.5 3.1193 10.6193 2 12 2C13.3807 2 14.5 3.1193 14.5 4.5ZM7 14C7 15.3807 5.8807 16.5 4.5 16.5C3.1193 16.5 2 15.3807 2 14C2 12.6193 3.1193 11.5 4.5 11.5C5.8807 11.5 7 12.6193 7 14ZM22 14C22 15.3807 20.8807 16.5 19.5 16.5C18.1193 16.5 17 15.3807 17 14C17 12.6193 18.1193 11.5 19.5 11.5C20.8807 11.5 22 12.6193 22 14ZM14.5 19.5C14.5 20.8807 13.3807 22 12 22C10.6193 22 9.5 20.8807 9.5 19.5C9.5 18.1193 10.6193 17 12 17C13.3807 17 14.5 18.1193 14.5 19.5ZM10.4509 6.4622L6.0491 12.0378M13.5491 6.4622L17.9509 12.0378M12 7L12 17"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FolderCode({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3 3L9.5 3C9.7652 3 10.0196 3.1054 10.2071 3.2929L12.4142 5.5L21 5.5C21.5523 5.5 22 5.9477 22 6.5L22 20C22 20.5523 21.5523 21 21 21L3 21C2.4477 21 2 20.5523 2 20L2 4C2 3.4477 2.4477 3 3 3ZM11 10.9142L9.5858 9.5L6.7929 12.2929C6.6054 12.4804 6.5 12.7348 6.5 13C6.5 13.2652 6.6054 13.5196 6.7929 13.7071L9.5858 16.5L11 15.0858L8.9142 13ZM14.4142 9.5L13 10.9142L15.0858 13L13 15.0858L14.4142 16.5L17.2071 13.7071C17.3946 13.5196 17.5 13.2652 17.5 13C17.5 12.7348 17.3946 12.4804 17.2071 12.2929Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}

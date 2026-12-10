import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ArrowBigUpDash({ size = 24, ...props }: IconProps) {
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
      <path d="M15.9999 20.9998C16.5522 20.9998 16.9999 21.4475 16.9999 21.9998C16.9999 22.5521 16.5522 22.9998 15.9999 22.9998L7.99993 22.9998C7.44765 22.9998 6.99993 22.5521 6.99993 21.9998C6.99993 21.4475 7.44765 20.9998 7.99993 20.9998L15.9999 20.9998ZM10.5859 1.58576C11.3669 0.804742 12.633 0.804751 13.414 1.58576L20.414 8.58576C20.9858 9.1577 21.1572 10.018 20.8476 10.7654C20.5379 11.5126 19.8087 11.9998 18.9999 11.9998L16.9999 11.9998L16.9999 16.9998C16.9998 18.1043 16.1044 18.9998 14.9999 18.9998L8.99993 18.9998C7.89544 18.9998 7.00004 18.1043 6.99993 16.9998L6.99993 11.9998L4.99993 11.9998C4.19117 11.9998 3.46196 11.5126 3.15228 10.7654C2.84267 10.018 3.01401 9.1577 3.58587 8.58576L10.5859 1.58576Z" fill="currentColor"/>
    </svg>
  )
}

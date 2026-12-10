import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ArrowBigLeftDash({ size = 24, ...props }: IconProps) {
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
      <path d="M8.58576 3.58587C9.1577 3.01401 10.018 2.84267 10.7654 3.15228C11.5126 3.46196 11.9998 4.19117 11.9998 4.99993L11.9998 6.99993L16.9998 6.99993C18.1043 7.00004 18.9998 7.89544 18.9998 8.99993L18.9998 14.9999C18.9998 16.1044 18.1043 16.9998 16.9998 16.9999L11.9998 16.9999L11.9998 18.9999C11.9998 19.8087 11.5126 20.5379 10.7654 20.8476C10.018 21.1572 9.1577 20.9858 8.58576 20.414L1.58576 13.414C0.804751 12.633 0.804742 11.3669 1.58576 10.5859L8.58576 3.58587ZM21.9998 6.99993C22.5521 6.99993 22.9998 7.44765 22.9998 7.99993L22.9998 15.9999C22.9998 16.5522 22.5521 16.9999 21.9998 16.9999C21.4475 16.9999 20.9998 16.5522 20.9998 15.9999L20.9998 7.99993C20.9998 7.44765 21.4475 6.99993 21.9998 6.99993Z" fill="currentColor"/>
    </svg>
  )
}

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
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M10.5859 1.58576C11.3669 0.804742 12.633 0.804751 13.414 1.58576L20.414 8.58576C20.9858 9.1577 21.1572 10.018 20.8476 10.7654C20.5379 11.5126 19.8087 11.9998 18.9999 11.9998L16.9999 11.9998L16.9999 16.9998C16.9998 18.1043 16.1044 18.9998 14.9999 18.9998L8.99993 18.9998C7.89544 18.9998 7.00004 18.1043 6.99993 16.9998L6.99993 11.9998L4.99993 11.9998C4.19117 11.9998 3.46196 11.5126 3.15228 10.7654C2.84267 10.018 3.01401 9.1577 3.58587 8.58576L10.5859 1.58576Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12.7071 2.2929L19.7071 9.2929C19.9931 9.5789 20.0787 10.009 19.9239 10.3827C19.7691 10.7564 19.4045 11 19 11L17 11C16.4477 11 16 11.4477 16 12L16 17C16 17.5523 15.5523 18 15 18L9 18C8.4477 18 8 17.5523 8 17L8 12C8 11.4477 7.5523 11 7 11L5 11C4.5955 11 4.2309 10.7564 4.0761 10.3827C3.9213 10.009 4.0069 9.5789 4.2929 9.2929L11.2929 2.2929C11.6834 1.9024 12.3166 1.9024 12.7071 2.2929ZM8 22L16 22"/>
    </svg>
  )
}

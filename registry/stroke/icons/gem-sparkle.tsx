import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function GemSparkle({ size = 24, ...props }: IconProps) {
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
      <path d="M8.4458 3L15.5542 3C16.1529 3 16.7202 3.2683 17.1001 3.7311L21.5459 9.1475C21.8395 9.5052 22 9.9536 22 10.4164C22 10.9225 21.8081 11.4098 21.4631 11.78L13.4631 20.3636C13.0848 20.7695 12.5549 21 12 21C11.4451 21 10.9152 20.7695 10.5369 20.3636L2.5369 11.78C2.1919 11.4098 2 10.9225 2 10.4164C2 9.9536 2.1605 9.5052 2.4541 9.1475L6.8999 3.7311C7.2798 3.2683 7.8471 3 8.4458 3Z"/>
      <path d="M12.6865 6.4674L13.4216 8.331C13.6466 8.9016 14.0984 9.3534 14.669 9.5784L16.5326 10.3135C16.8148 10.4246 17 10.697 17 11C17 11.303 16.8148 11.5754 16.5326 11.6865L14.669 12.4216C14.0984 12.6466 13.6466 13.0984 13.4216 13.669L12.6865 15.5326C12.5754 15.8148 12.303 16 12 16C11.697 16 11.4246 15.8148 11.3135 15.5326L10.5784 13.669C10.3534 13.0984 9.9016 12.6466 9.331 12.4216L7.4674 11.6865C7.1852 11.5754 7 11.303 7 11C7 10.697 7.1852 10.4246 7.4674 10.3135L9.331 9.5784C9.9016 9.3534 10.3534 8.9016 10.5784 8.331L11.3135 6.4674C11.4246 6.1852 11.697 6 12 6C12.303 6 12.5754 6.1852 12.6865 6.4674Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

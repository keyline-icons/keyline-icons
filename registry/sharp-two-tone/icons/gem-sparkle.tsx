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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M17.7243 16.4278L12.7248 21.6874C12.536 21.886 12.274 21.9984 12 21.9984C11.726 21.9984 11.464 21.886 11.2752 21.6874L1.2763 11.1683C1.0996 10.9824 1.0011 10.7357 1.0011 10.4793C1.0011 10.2662 1.0692 10.0587 1.1954 9.887L6.6943 2.4077C6.8828 2.1514 7.1819 2 7.5 2L16.5 2C16.8181 2 17.1172 2.1514 17.3057 2.4077L22.8046 9.887C22.9308 10.0587 22.9989 10.2662 22.9989 10.4793C22.9989 10.7357 22.9004 10.9824 22.7237 11.1683L17.7243 16.4278Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M7.5 3L16.5 3L21.9989 10.4793L12 20.9984L2.0011 10.4793L7.5 3Z"/>
      <path d="M12.6865 6.4674L13.7745 9.2255L16.5326 10.3135C16.8148 10.4246 17 10.697 17 11C17 11.303 16.8148 11.5754 16.5326 11.6865L13.7745 12.7745L12.6865 15.5326C12.5754 15.8148 12.303 16 12 16C11.697 16 11.4246 15.8148 11.3135 15.5326L10.2255 12.7745L7.4674 11.6865C7.1852 11.5754 7 11.303 7 11C7 10.697 7.1852 10.4246 7.4674 10.3135L10.2255 9.2255L11.3135 6.4674C11.4246 6.1852 11.697 6 12 6C12.303 6 12.5754 6.1852 12.6865 6.4674Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

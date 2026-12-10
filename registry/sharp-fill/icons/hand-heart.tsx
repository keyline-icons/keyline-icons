import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M16.2002 1C19.3617 1.0001 21.9998 3.4678 22 6.5996C22 8.3103 21.3292 9.7769 20.3516 11.0752C20.1178 10.3338 19.7083 9.6361 19.1211 9.0488C17.1695 7.0973 14.0004 7.0972 12.0488 9.0488L11.0908 10.0039C11.0606 10.003 11.0304 10 11 10L6.2998 10C5.8793 10.0001 5.4684 10.0895 5.0908 10.2559C4.4248 9.1639 4 7.9581 4 6.5996C4.0002 3.4678 6.6383 1.0001 9.7998 1C10.9879 1 12.06 1.3577 13 1.9648C13.94 1.3577 15.0121 1 16.2002 1ZM3 16.3L6.0071 13.2929C6.1946 13.1054 6.449 13 6.7142 13L9.5 13C10.3284 13 11 13.6716 11 14.5L11.17 14.17L14.17 11.17C14.9511 10.3889 16.2189 10.3889 17 11.17C17.7811 11.9511 17.7811 13.2189 17 14L12.2929 18.7071C12.1054 18.8946 11.851 19 11.5858 19L5 19L3 21L3 16.3Z" fill="currentColor" stroke="none"/>
      <path d="M3 13L3 23M11 15.5L11 13L6.3 13L3 16.3M3 21L5 19L12 19L17 14C17.7811 13.2189 17.7811 11.9511 17 11.17C16.2189 10.3889 14.9511 10.3889 14.17 11.17L11.0498 14.2902"/>
    </svg>
  )
}

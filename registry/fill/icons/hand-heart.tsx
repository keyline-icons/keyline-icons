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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16.2002 1C15.0153 1 13.9408 1.3539 13 1.9629C12.0592 1.3539 10.9847 1 9.7998 1C6.6373 1.0001 4.0002 3.4673 4 6.5996C4 8.007 4.456 9.2495 5.1631 10.3721C5.7106 10.138 6.3267 10 7 10L9.5 10C9.981 10 10.4439 10.0768 10.8779 10.2168L12.0488 9.0488C14.0015 7.0962 17.1685 7.0962 19.1211 9.0488C19.7085 9.6365 20.1177 10.3346 20.3516 11.0762C21.3289 9.7778 22 8.311 22 6.5996C21.9998 3.4673 19.3627 1.0001 16.2002 1ZM3 16.3L5.8 13.5C6.1 13.2 6.5 13 7 13H9.5C10.32843 13 11 13.67157 11 14.5L11.17 14.17L14.17 11.17C14.95105 10.38895 16.21895 10.38895 17 11.17C17.78105 11.95105 17.78105 13.21895 17 14L13 18C12.4 18.6 11.5 19 10.5 19H5.82843C5.29847 19 4.78921 19.21079 4.41421 19.58579L3 21Z" fill="currentColor" stroke="none"/>
      <path d="M3 14V22M11 14.5C11 13.67157 10.32843 13 9.5 13H7C6.5 13 6.1 13.2 5.8 13.5L3 16.3M3 21L4.41421 19.58579C4.78921 19.21079 5.29847 19 5.82843 19H10.5C11.5 19 12.4 18.6 13 18L17 14C17.78105 13.21895 17.78105 11.95105 17 11.17C16.21895 10.38895 14.95105 10.38895 14.17 11.17L11.17 14.17"/>
    </svg>
  )
}

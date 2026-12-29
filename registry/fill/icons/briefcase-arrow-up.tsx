import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function BriefcaseArrowUp({ size = 24, ...props }: IconProps) {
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
      <path d="M6 5L18 5C20.2092 5 22 6.7908 22 9L22 15C22 17.2092 20.2092 19 18 19L6 19C3.7908 19 2 17.2092 2 15L2 9C2 6.7908 3.7908 5 6 5ZM11.3882 9.2089C11.3492 9.2391 11.3126 9.2721 11.2784 9.3077L8.2939 12.2922C8.1064 12.4797 8.001 12.7341 8.001 12.9993C8.001 13.5516 8.4487 13.9993 9.001 13.9993C9.2662 13.9993 9.5206 13.8939 9.7081 13.7064L11 12.4145L11 14C11 14.5523 11.4477 15 12 15C12.5523 15 13 14.5523 13 14L13 12.4125L14.2939 13.7064C14.4814 13.8939 14.7358 13.9993 15.001 13.9993C15.5533 13.9993 16.001 13.5516 16.001 12.9993C16.001 12.7341 15.8956 12.4797 15.7081 12.2922L12.7081 9.2922C12.5205 9.1046 12.2662 8.9993 12.0009 8.9993C11.7791 8.9993 11.5635 9.073 11.3882 9.2089Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M8.5 6L8.5 5C8.5 3.3431 9.8431 2 11.5 2L12.5 2C14.1569 2 15.5 3.3431 15.5 5L15.5 6M3 22L21 22"/>
    </svg>
  )
}

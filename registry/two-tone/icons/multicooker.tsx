import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Multicooker({ size = 24, ...props }: IconProps) {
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
      <path d="M20.0353 8L3.9647 8C3.6885 8 3.4647 7.7761 3.4647 7.5C3.4647 7.4039 3.4924 7.3098 3.5444 7.229C3.6413 7.0789 3.7488 6.9348 3.8652 6.7972C4.3812 6.1872 5.0887 5.6808 5.8959 5.2772C6.7857 4.8323 7.8413 4.4897 9 4.2719L9 4C9 2.8954 9.8954 2 11 2L13 2C14.1046 2 15 2.8954 15 4L15 4.2719C16.1587 4.4897 17.2143 4.8323 18.1041 5.2772C18.9113 5.6808 19.6188 6.1872 20.1348 6.7972C20.2512 6.9348 20.3587 7.0789 20.4556 7.229C20.5076 7.3098 20.5353 7.4039 20.5353 7.5C20.5353 7.7761 20.3115 8 20.0353 8ZM2 8.0001L22 8.0001L22 18.0001C22 20.2092 20.2091 22.0001 18 22.0001L6 22.0001C3.7909 22.0001 2 20.2092 2 18.0001Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M10 5V4C10 3.4477 10.4477 3 11 3H13C13.5523 3 14 3.4477 14 4V5M4 9C4 6.7909 7.5817 5 12 5C16.4183 5 20 6.7909 20 9M2 9H22M3 9V18C3 19.6569 4.3431 21 6 21H18C19.6569 21 21 19.6569 21 18V9M10 13L14 13C14.5523 13 15 13.4477 15 14L15 16C15 16.5523 14.5523 17 14 17L10 17C9.4477 17 9 16.5523 9 16L9 14C9 13.4477 9.4477 13 10 13Z"/>
    </svg>
  )
}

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
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.0353 8L3.9647 8C3.6885 8 3.4647 7.7761 3.4647 7.5C3.4647 7.4039 3.4924 7.3098 3.5444 7.229C3.6413 7.0789 3.7488 6.9348 3.8652 6.7972C4.3812 6.1872 5.0887 5.6808 5.8959 5.2772C6.7857 4.8323 7.8413 4.4897 9 4.2719L9 4C9 2.8954 9.8954 2 11 2L13 2C14.1046 2 15 2.8954 15 4L15 4.2719C16.1587 4.4897 17.2143 4.8323 18.1041 5.2772C18.9113 5.6808 19.6188 6.1872 20.1348 6.7972C20.2512 6.9348 20.3587 7.0789 20.4556 7.229C20.5076 7.3098 20.5353 7.4039 20.5353 7.5C20.5353 7.7761 20.3115 8 20.0353 8Z" fill="currentColor"/>
      <path d="M22 12.0001L22 18C22 20.2091 20.2091 22 18 22L6 22C3.7909 22 2 20.2091 2 18L2 12.0001C1.4477 12.0001 1 11.5524 1 11.0001C1 10.4478 1.4477 10.0001 2 10L22 10.0001C22.5523 10.0001 23 10.4478 23 11.0001C23 11.5524 22.5523 12.0001 22 12.0001ZM10 12C8.8954 12 8 12.8954 8 14L8 16C8 17.1046 8.8954 18 10 18L14 18C15.1046 18 16 17.1046 16 16L16 14C16 12.8954 15.1046 12 14 12Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"/>
    </svg>
  )
}

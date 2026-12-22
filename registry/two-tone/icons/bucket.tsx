import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Bucket({ size = 24, ...props }: IconProps) {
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
      <path d="M3.0883 3.0468C2.4938 3.5154 2 4.1805 2 5C2 5.0429 2.0028 5.0858 2.0083 5.1283L3.8699 19.5133C3.9984 20.5065 4.4887 21.3828 5.1961 22.0045C5.9035 22.6262 6.8354 23 7.8368 23L16.1632 23C17.1646 23 18.0965 22.6262 18.8039 22.0045C19.5113 21.3828 20.0016 20.5065 20.1301 19.5133L21.9917 5.1283C21.9972 5.0858 22 5.0429 22 5C22 4.1805 21.5062 3.5154 20.9117 3.0468C20.3172 2.5783 19.5669 2.2255 18.6802 1.93C17.7935 1.6344 16.7694 1.4044 15.6428 1.2455C14.5162 1.0867 13.2877 1 12 1C10.7123 1 9.4838 1.0867 8.3572 1.2455C7.2306 1.4044 6.2065 1.6344 5.3198 1.93C4.4331 2.2255 3.6828 2.5783 3.0883 3.0468Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M12 2C16.9706 2 21 3.3431 21 5C21 6.6569 16.9706 8 12 8C7.0294 8 3 6.6569 3 5C3 3.3431 7.0294 2 12 2ZM3 5L4.8616 19.385C5.0551 20.8806 6.3288 22 7.8368 22L16.1632 22C17.6712 22 18.9449 20.8806 19.1384 19.385L21 5M2 9C3.581 11.5301 5.7637 13.5891 8.0352 15.5229C8.397 15.8309 8.8566 16 9.3317 16L14.6683 16C15.1434 16 15.603 15.8309 15.9647 15.5229C18.2363 13.5891 20.419 11.5301 22 9"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Bulldozer({ size = 24, ...props }: IconProps) {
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
      <path d="M14.0223 12.5L16.0251 12.5C16.1645 14.984 16.885 17.3906 18.2259 19.4554L19.2289 21C20.1526 21 21.0763 21 22 21C22.3666 21 22.7039 20.7994 22.8788 20.4772C23.0538 20.155 23.0384 19.7629 22.8387 19.4554C21.3964 17.2343 21 14.4496 21 11.6C21 9.4898 21.6534 7.4056 22.6829 5.4695C22.8477 5.1595 22.838 4.7859 22.6572 4.485C22.4764 4.1841 22.151 4 21.8 4L20.8 4C19.4667 4 18.1333 4 16.8 4C16.4459 4 16.1182 4.1872 15.9385 4.4923C14.8561 6.3289 14.21 8.3843 14.0433 10.5L6.25 10.5C4.8062 10.5 3.4866 11.0888 2.5377 12.0377C1.5888 12.9866 1 14.3062 1 15.75C1 17.1938 1.5888 18.5134 2.5377 19.4623C3.4866 20.4112 4.8062 21 6.25 21L16.8442 21L16.5485 20.5446C14.9789 18.1275 14.1637 15.3376 14.0223 12.5ZM7.75 15.75C7.75 16.3023 7.3023 16.75 6.75 16.75C6.1977 16.75 5.75 16.3023 5.75 15.75C5.75 15.1977 6.1977 14.75 6.75 14.75C7.3023 14.75 7.75 15.1977 7.75 15.75ZM12.25 15.75C12.25 16.3023 11.8023 16.75 11.25 16.75C10.6977 16.75 10.25 16.3023 10.25 15.75C10.25 15.1977 10.6977 14.75 11.25 14.75C11.8023 14.75 12.25 15.1977 12.25 15.75Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1 4L10.6 4M4 4L4 12.1444M8.6 4L9.6 7L15.841 7"/>
    </svg>
  )
}

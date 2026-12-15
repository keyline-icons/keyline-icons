import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Wing({ size = 24, ...props }: IconProps) {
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
      <path d="M21.9992 4.0406C21.9527 5.184 21.9519 6.3298 21.5014 7.3803C20.9011 8.7801 19.6426 9.7125 18.4692 10.6825C18.3655 10.7681 18.3316 10.9123 18.386 11.0352C18.826 12.0285 18.406 13.1929 17.6816 14.0885C16.7243 15.2721 15.3666 16.0285 13.9068 16.4586C13.7699 16.499 13.6804 16.6301 13.6927 16.7723C13.7843 17.8312 13.2636 18.8505 12.4544 19.577C11.2624 20.6472 9.6353 21 8.0314 21C4.6881 21 2 18.2576 2 14.9016C2 11.5035 4.6115 8.8672 7.6293 7.177C11.6673 4.9154 16.266 4.0831 20.7717 3.0264C21.0759 2.9551 21.396 3.0301 21.637 3.2291C21.8779 3.4282 22.0119 3.7284 21.9992 4.0406ZM18.3667 10.8523C17.2354 11.3877 15.9175 11.6492 14.6659 11.6492C13.4143 11.6492 12.1783 11.3714 11.0471 10.836M13.7415 16.5806C12.7613 16.8574 11.6534 16.8739 10.645 16.7311C9.6468 16.5898 8.6885 16.2438 7.8303 15.7147"/>
    </svg>
  )
}

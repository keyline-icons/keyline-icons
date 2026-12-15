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
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M22 3C21.9532 4.5596 21.9519 6.3298 21.5014 7.3803C20.9011 8.7801 19.5375 9.7994 18.294 10.8274C18.7708 11.9038 18.406 13.1929 17.6816 14.0885C16.7243 15.2721 15.2254 16.0701 13.6715 16.5279C13.7716 17.6846 13.2636 18.8505 12.4544 19.577C11.2624 20.6472 9.6353 21 8.0314 21C4.6881 21 2 18.2576 2 14.9016C2 11.5035 4.6115 8.8672 7.6293 7.177C11.6673 4.9154 17.003 4.0673 22 3ZM18.294 10.8274C17.1991 11.3753 15.9175 11.6492 14.6659 11.6492C13.4143 11.6492 12.1783 11.3714 11.0471 10.836L10.4749 10.5652M13.6715 16.5279C12.7263 16.831 11.6534 16.8739 10.645 16.7311C9.6468 16.5898 8.6885 16.2438 7.8303 15.7147L7.3551 15.4217"/>
    </svg>
  )
}

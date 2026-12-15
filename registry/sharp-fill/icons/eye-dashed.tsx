import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function EyeDashed({ size = 24, ...props }: IconProps) {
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
      <path d="M2.6636 14.0384L2.4187 13.3934C2.2483 12.9446 2.1079 12.4794 2 12C2.1105 11.5089 2.2552 11.0327 2.4312 10.5738L2.6774 9.9319M4.2511 7.526L4.547 7.2128C5.2096 6.5116 5.9685 5.9066 6.7998 5.4167L7.2921 5.1266M9.6897 4.225L10.5487 4.1026C11.024 4.0349 11.5086 4 12 4C12.5034 4 12.9997 4.0366 13.4861 4.1076L14.3417 4.2325M16.7401 5.1434L17.2295 5.434C18.0591 5.9266 18.816 6.5341 19.4764 7.2376L19.7726 7.5532M21.3364 9.9616L21.5813 10.6066C21.7517 11.0554 21.8921 11.5206 22 12C21.8895 12.4911 21.7448 12.9673 21.5688 13.4262L21.3226 14.0681M19.7489 16.474L19.453 16.7872C18.7904 17.4884 18.0315 18.0934 17.2002 18.5833L16.7079 18.8734M14.3103 19.775L13.4513 19.8974C12.976 19.9651 12.4914 20 12 20C11.4966 20 11.0003 19.9634 10.5139 19.8924L9.6583 19.7675M7.2599 18.8566L6.7705 18.566C5.9409 18.0734 5.184 17.4659 4.5236 16.7624L4.2274 16.4468"/>
      <path d="M16 12C16 14.2092 14.2092 16 12 16C9.7908 16 8 14.2092 8 12C8 9.7908 9.7908 8 12 8C14.2092 8 16 9.7908 16 12Z" fill="currentColor" stroke="none"/>
    </svg>
  )
}

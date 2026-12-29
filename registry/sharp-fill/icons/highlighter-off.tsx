import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HighlighterOff({ size = 24, ...props }: IconProps) {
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
      <path d="M8.6436 8.6436L6.6924 10.0789C6.4363 10.2673 6.285 10.5664 6.285 10.8844L6.285 11.5401C6.285 12.0283 6.1363 12.4585 5.8637 12.8969C5.5791 13.3546 5.1786 13.7927 4.6872 14.2995L4.351 14.6464C4.1701 14.8329 4.069 15.0826 4.069 15.3424C4.069 15.6023 4.1702 15.8519 4.351 16.0385L8.3161 20.1283C8.5045 20.3225 8.7635 20.4322 9.0341 20.4322C9.3047 20.4322 9.5637 20.3225 9.7521 20.1282L10.0883 19.7814C10.5804 19.2739 11.004 18.8622 11.4448 18.5705C11.8659 18.2919 12.2692 18.1464 12.7204 18.1464L13.3561 18.1464C13.6845 18.1464 13.9919 17.9852 14.1787 17.7151L15.6242 15.6242ZM17.1189 13.462L21.8226 6.6581C21.9381 6.4909 22 6.2926 22 6.0894C22 5.8295 21.8988 5.5797 21.7178 5.3931L18.721 2.3037C18.5326 2.1096 18.2737 2 18.0032 2C17.79 2 17.5824 2.0681 17.4106 2.1945L10.7505 7.0937Z" fill="currentColor" stroke="none"/>
      <path d="M8.782 18.6996L6.5517 21L4.5 21C3.8975 21 3.3535 20.6395 3.1187 20.0847C2.8838 19.5299 3.0037 18.8884 3.4231 18.4559L5.7509 16.0548M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}

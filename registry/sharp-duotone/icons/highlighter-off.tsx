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
      <path d="M6.6924 10.0789L8.6436 8.6436L15.6242 15.6242L14.1787 17.7151C13.9919 17.9852 13.6845 18.1464 13.3561 18.1464L12.7204 18.1464C12.2692 18.1464 11.8659 18.2919 11.4448 18.5705C11.004 18.8622 10.5804 19.2739 10.0883 19.7814L9.7521 20.1282C9.5637 20.3225 9.3047 20.4322 9.0341 20.4322C8.88 20.4322 8.7297 20.3966 8.594 20.3301L7.2697 21.6961C7.0813 21.8904 6.8223 22 6.5517 22L4.5 22C3.4958 22 2.5891 21.3991 2.1978 20.4744C1.8063 19.5499 2.0062 18.4806 2.7052 17.7597L4.3625 16.0503L4.351 16.0385C4.1702 15.8519 4.069 15.6023 4.069 15.3424C4.069 15.0826 4.1701 14.8329 4.351 14.6464L4.6872 14.2995C5.1786 13.7927 5.5791 13.3546 5.8637 12.8969C6.1363 12.4585 6.285 12.0283 6.285 11.5401L6.285 10.8844C6.285 10.5664 6.4363 10.2673 6.6924 10.0789ZM7.1601 18.9359L5.7553 17.4869L4.1411 19.152C4.0012 19.2962 3.9613 19.5099 4.0396 19.6948C4.1179 19.8799 4.2992 20 4.5 20L6.1284 20ZM17.1189 13.462L10.7505 7.0937L17.4106 2.1945C17.5824 2.0681 17.79 2 18.0032 2C18.2737 2 18.5326 2.1096 18.721 2.3037L21.7178 5.3931C21.8988 5.5797 22 5.8295 22 6.0894C22 6.2926 21.9381 6.4909 21.8226 6.6581Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M1.7071 1.7071L22.2929 22.2929"/>
    </svg>
  )
}

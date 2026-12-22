import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Cannon({ size = 24, ...props }: IconProps) {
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
      <path d="M16.6256 15.5C16.6256 18.5377 14.1632 21 11.1256 21C8.0879 21 5.6256 18.5377 5.6256 15.5C5.6256 12.4624 8.0879 10 11.1256 10C14.1632 10 16.6256 12.4624 16.6256 15.5ZM5.9979 13.5108L5.7922 13.5889C5.4604 13.715 5.0915 13.7004 4.7706 13.5486C4.4498 13.3968 4.2046 13.1209 4.0916 12.7844L3.3783 10.6601C3.1566 9.9997 3.2205 9.2766 3.5547 8.6652C3.8888 8.0539 4.463 7.6097 5.1387 7.4398L17.1162 4.4281C17.2149 4.4032 17.3092 4.3635 17.396 4.3102L19.2869 3.148C19.5466 2.9884 19.8649 2.956 20.1515 3.0599C20.438 3.1638 20.6615 3.3927 20.7585 3.6817L21.948 7.2241C22.0471 7.5191 22.0031 7.8434 21.8292 8.1014C21.6552 8.3594 21.3711 8.5218 21.0604 8.5406L18.8586 8.6739C18.7577 8.68 18.6584 8.7013 18.5639 8.7372L13.6392 10.608M6.3914 18.2996L2 20.8964"/>
      <path d="M12.6256 15.5C12.6256 16.3285 11.954 17 11.1256 17C10.2971 17 9.6256 16.3285 9.6256 15.5C9.6256 14.6716 10.2971 14 11.1256 14C11.954 14 12.6256 14.6716 12.6256 15.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
    </svg>
  )
}

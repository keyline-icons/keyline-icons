import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ShuttleSpace({ size = 24, ...props }: IconProps) {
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
      <path d="M13.6534 1.4364C13.1749 1.1646 12.6052 1 12 1C11.3948 1 10.8251 1.1646 10.3466 1.4364C9.8682 1.7082 9.4786 2.0767 9.1538 2.4815C8.829 2.8862 8.5657 3.3301 8.3395 3.7848C8.1134 4.2396 7.9248 4.706 7.7603 5.158C7.3258 6.3518 7 7.6394 7 9L7 11.6795L2.1863 18.4188C2.0651 18.5884 2 18.7916 2 19L2 20.5C2 21.0523 2.4477 21.5 3 21.5L7 21.5L7 22C7 22.5523 7.4477 23 8 23L16 23C16.5523 23 17 22.5523 17 22L17 21.5L21 21.5C21.5523 21.5 22 21.0523 22 20.5L22 19C22 18.7916 21.9349 18.5884 21.8137 18.4188L17 11.6795L17 9C17 7.6394 16.6742 6.3518 16.2397 5.158C16.0752 4.706 15.8866 4.2396 15.6605 3.7848C15.4343 3.3301 15.171 2.8862 14.8462 2.4815C14.5214 2.0767 14.1318 1.7082 13.6534 1.4364Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M13 23L13 13.5L11 13.5L11 23Z" fill="currentColor"/>
    </svg>
  )
}

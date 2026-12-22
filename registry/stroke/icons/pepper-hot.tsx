import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function PepperHot({ size = 24, ...props }: IconProps) {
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
      <path d="M13.0268 9.4C13.5635 7.3972 15.444 6.0554 17.5124 6.2C19.9208 6.3684 22.0767 7.9449 21.9979 10.2C21.9418 11.809 21.5049 13.3802 20.7462 14.8C19.7575 16.65 18.27 18.1682 16.5735 19.4C14.4841 20.9172 12.0625 22 9.4801 22C6.4639 22 3.8204 20.2911 2.0904 17.8199C1.9675 17.6443 1.9701 17.41 2.0969 17.2373C2.2237 17.0645 2.4465 16.9918 2.6508 17.0564C3.1113 17.202 3.5778 17.3251 4.0557 17.4C6.5177 17.786 9.0138 16.8963 10.6276 15C11.9636 13.43 12.4945 11.3865 13.0268 9.4ZM12.6065 10.922C13.3609 11.7362 14.4204 12.1993 15.5304 12.2C16.7019 12.2008 17.8056 11.6801 18.9728 11.6C19.9335 11.5341 20.891 11.7678 21.7134 12.2689M17.5124 6.2C17.1096 5.541 16.9964 4.7451 17.1994 4C17.5138 2.8465 18.5176 2 19.703 2"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HandHeart({ size = 24, ...props }: IconProps) {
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
      <path d="M16.2002 1C19.3627 1.0001 21.9998 3.4673 22 6.5996C22 9.2402 20.4057 11.301 18.5459 13.0527C18.6894 12.1374 18.4119 11.1689 17.707 10.4639C16.5355 9.2923 14.6345 9.2924 13.4629 10.4639L11.2285 12.6973C10.7794 12.2667 10.1713 12.001 9.5 12.001L7 12.001C6.813 12.001 6.6342 12.0199 6.4639 12.0537C5.0581 10.5183 4 8.7496 4 6.5996C4.0002 3.4673 6.6373 1.0001 9.7998 1C10.9847 1 12.0592 1.3539 13 1.9629C13.9408 1.3539 15.0153 1 16.2002 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M13.4629 10.4635C14.6345 9.29202 16.5355 9.29191 17.707 10.4635C18.8784 11.6351 18.8787 13.5361 17.707 14.7076L13.707 18.7076C12.9174 19.4971 11.762 20.0006 10.5 20.0006H5.82812C5.56345 20.0006 5.30843 20.1062 5.12109 20.2935L3.70703 21.7076C3.42106 21.9934 2.99072 22.0791 2.61719 21.9244C2.2437 21.7697 2.00022 21.4048 2 21.0006V16.3004C2 16.0352 2.10554 15.7809 2.29297 15.5933L5.09277 12.7935C5.55972 12.3266 6.20701 12.0006 7 12.0006H9.5C10.1713 12.0006 10.7794 12.2663 11.2285 12.6969L13.4629 10.4635Z" fill="currentColor" stroke="none"/>
      <path d="M3 14V22"/>
    </svg>
  )
}

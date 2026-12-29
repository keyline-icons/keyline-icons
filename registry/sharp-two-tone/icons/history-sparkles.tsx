import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function HistorySparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M11.1099 20.8467L12 20.9451C12.3283 20.9814 12.662 21 13 21C17.9706 21 22 16.9706 22 12C22 7.0294 17.9706 3 13 3C10.5169 3 8.1441 4.0259 6.4432 5.8349L5.9867 6.3204M5.1631 2.1414L5.7999 6.5999L10.2586 5.9631" strokeOpacity="0.4"/>
      <path d="M13 7L13 12L18 12"/>
      <path d="M5.5492 14.3739L6.4196 16.5804L8.6261 17.4508C8.8518 17.5397 9 17.7576 9 18C9 18.2424 8.8518 18.4603 8.6261 18.5492L6.4196 19.4196L5.5492 21.6261C5.4603 21.8518 5.2424 22 5 22C4.7576 22 4.5397 21.8518 4.4508 21.6261L3.5804 19.4196L1.3739 18.5492C1.1482 18.4603 1 18.2424 1 18C1 17.7576 1.1482 17.5397 1.3739 17.4508L3.5804 16.5804L4.4508 14.3739C4.5397 14.1482 4.7576 14 5 14C5.2424 14 5.4603 14.1482 5.5492 14.3739Z" fill="currentColor" stroke="none"/>
      <path d="M8.2746 10.1869L8.7098 11.2902L9.8131 11.7254C9.9259 11.7698 10 11.8788 10 12C10 12.1212 9.9259 12.2302 9.8131 12.2746L8.7098 12.7098L8.2746 13.8131C8.2302 13.9259 8.1212 14 8 14C7.8788 14 7.7698 13.9259 7.7254 13.8131L7.2902 12.7098L6.1869 12.2746C6.0741 12.2302 6 12.1212 6 12C6 11.8788 6.0741 11.7698 6.1869 11.7254L7.2902 11.2902L7.7254 10.1869C7.7698 10.0741 7.8788 10 8 10C8.1212 10 8.2302 10.0741 8.2746 10.1869Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}

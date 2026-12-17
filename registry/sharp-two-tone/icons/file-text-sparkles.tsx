import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileTextSparkles({ size = 24, ...props }: IconProps) {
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
      <path d="M18 13L18 8L12 2L2 2L2 22L13 22M12 2L12 8L18 8M5 13H11M5 17H13"/>
      <path d="M19.5492 15.3739L20.4196 17.5804L22.6261 18.4508C22.8518 18.5397 23 18.7576 23 19C23 19.2424 22.8518 19.4603 22.6261 19.5492L20.4196 20.4196L19.5492 22.6261C19.4603 22.8518 19.2424 23 19 23C18.7576 23 18.5397 22.8518 18.4508 22.6261L17.5804 20.4196L15.3739 19.5492C15.1482 19.4603 15 19.2424 15 19C15 18.7576 15.1482 18.5397 15.3739 18.4508L17.5804 17.5804L18.4508 15.3739C18.5397 15.1482 18.7576 15 19 15C19.2424 15 19.4603 15.1482 19.5492 15.3739Z" fill="currentColor" stroke="none"/>
      <path d="M7.2746 5.6869L7.7098 6.7902L8.8131 7.2254C8.9259 7.2698 9 7.3788 9 7.5C9 7.6212 8.9259 7.7302 8.8131 7.7746L7.7098 8.2098L7.2746 9.3131C7.2302 9.4259 7.1212 9.5 7 9.5C6.8788 9.5 6.7698 9.4259 6.7254 9.3131L6.2902 8.2098L5.1869 7.7746C5.0741 7.7302 5 7.6212 5 7.5C5 7.3788 5.0741 7.2698 5.1869 7.2254L6.2902 6.7902L6.7254 5.6869C6.7698 5.5741 6.8788 5.5 7 5.5C7.1212 5.5 7.2302 5.5741 7.2746 5.6869Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
    </svg>
  )
}

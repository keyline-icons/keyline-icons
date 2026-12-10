import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileMd({ size = 24, ...props }: IconProps) {
  const k = (Number(props.strokeWidth ?? 2) || 2) / 2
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
      <path d="M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8"/>
      <path d="M5.75 23L5.75 15.25L8.25 19.59L10.75 15.25L10.75 23M14.25 15.25L16.25 15.25C17.3546 15.25 18.25 16.1454 18.25 17.25L18.25 20.25C18.25 21.3546 17.3546 22.25 16.25 22.25L14.25 22.25Z" strokeWidth={1.5 * k}/>
    </svg>
  )
}

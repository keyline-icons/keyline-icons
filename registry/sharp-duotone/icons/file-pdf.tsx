import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FilePdf({ size = 24, ...props }: IconProps) {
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
      <path d="M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2.75 23L2.75 15.25L4.553 15.25C5.6741 15.25 6.5829 16.1589 6.5829 17.28C6.5829 18.4011 5.6741 19.31 4.553 19.31L2.75 19.31M10.0829 15.25L11.9995 15.25C13.058 15.25 13.9161 16.1081 13.9161 17.1667L13.9161 20.3333C13.9161 21.3919 13.058 22.25 11.9995 22.25L10.0829 22.25ZM22 15.25L17.4167 15.25L17.4167 23M17.4167 18.75L21.2337 18.75" strokeWidth={1.5 * k}/>
    </svg>
  )
}

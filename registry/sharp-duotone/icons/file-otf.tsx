import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileOtf({ size = 24, ...props }: IconProps) {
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
      <path d="M4.6666 15.25C5.7252 15.25 6.5833 16.1081 6.5833 17.1667L6.5833 20.3333C6.5833 21.3919 5.7252 22.25 4.6666 22.25C3.6081 22.25 2.75 21.3919 2.75 20.3333L2.75 17.1667C2.75 16.1081 3.6081 15.25 4.6666 15.25ZM9.3329 15.25L14.6661 15.25M11.9995 15.25L11.9995 23M22 15.25L17.4167 15.25L17.4167 23M17.4167 18.75L21.2337 18.75" strokeWidth={1.5 * k}/>
    </svg>
  )
}

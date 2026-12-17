import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileMov({ size = 24, ...props }: IconProps) {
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
      <path d="M1.75 23L1.75 15.25L4.3455 19.59L6.9411 15.25L6.9411 23M12.5164 15.25C13.6632 15.25 14.5928 16.1799 14.5928 17.3269L14.5928 20.1731C14.5928 21.3201 13.6632 22.25 12.5164 22.25C11.3696 22.25 10.4399 21.3201 10.4399 20.1731L10.4399 17.3269C10.4399 16.1799 11.3696 15.25 12.5164 15.25ZM18.0562 15.1287L20.1686 22.25L22.281 15.1287" strokeWidth={1.5 * k}/>
    </svg>
  )
}

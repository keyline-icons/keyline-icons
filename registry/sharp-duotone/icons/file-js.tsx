import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileJs({ size = 24, ...props }: IconProps) {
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
      <path d="M10.2476 14.5L10.2476 20C10.2476 21.2426 9.2402 22.25 7.9976 22.25C6.7549 22.25 5.7476 21.2426 5.7476 20L5.7474 19.25M18.3094 16.6827L18.2476 16.533C17.9106 15.717 17.0096 15.25 15.9976 15.25C14.7596 15.25 13.7476 16.067 13.7476 17.117C13.7476 19.567 18.2476 17.933 18.2476 20.383C18.2476 21.433 17.2356 22.25 15.9976 22.25C14.9856 22.25 14.0856 21.783 13.7476 20.967L13.6854 20.8171" strokeWidth={1.5 * k}/>
    </svg>
  )
}

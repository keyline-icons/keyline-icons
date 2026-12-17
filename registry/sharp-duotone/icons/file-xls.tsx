import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileXls({ size = 24, ...props }: IconProps) {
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
      <path d="M2.6579 15.0726L6.6834 22.4274M6.6834 15.0726L2.6579 22.4274M10.084 14.5L10.084 22.25L14.6653 22.25M21.2925 16.668L21.245 16.533C20.9582 15.717 20.1916 15.25 19.33 15.25C18.2766 15.25 17.4141 16.067 17.4141 17.117C17.4141 19.567 21.245 17.933 21.245 20.383C21.245 21.433 20.3835 22.25 19.33 22.25C18.4675 22.25 17.7019 21.783 17.4141 20.967L17.3663 20.8317" strokeWidth={1.5 * k}/>
    </svg>
  )
}

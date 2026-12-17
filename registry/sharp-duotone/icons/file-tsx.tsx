import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileTsx({ size = 24, ...props }: IconProps) {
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
      <path d="M2 15.25L7.3322 15.25M4.6661 15.25L4.6661 23M13.9603 16.668L13.9128 16.533C13.6259 15.717 12.8591 15.25 11.9973 15.25C10.9436 15.25 10.0809 16.067 10.0809 17.117C10.0809 19.567 13.9128 17.933 13.9128 20.383C13.9128 21.433 13.051 22.25 11.9973 22.25C11.1346 22.25 10.3678 21.783 10.0809 20.967L10.0334 20.832M17.3156 15.0726L21.3421 22.4274M21.3421 15.0726L17.3156 22.4274" strokeWidth={1.5 * k}/>
    </svg>
  )
}

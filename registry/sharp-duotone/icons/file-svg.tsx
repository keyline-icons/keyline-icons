import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileSvg({ size = 24, ...props }: IconProps) {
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
      <path d="M6.6344 16.668L6.5869 16.533C6.3 15.717 5.5332 15.25 4.6714 15.25C3.6168 15.25 2.755 16.067 2.755 17.117C2.755 19.567 6.5869 17.933 6.5869 20.383C6.5869 21.433 5.7251 22.25 4.6714 22.25C3.8087 22.25 3.0429 21.783 2.755 20.967L2.7072 20.8317M10.0543 15.1345L12.002 22.25L13.9497 15.1345M21.099 16.3906L20.9937 16.208C20.5603 15.4562 19.6759 15.0896 18.8379 15.3142C17.9998 15.5389 17.4173 16.2988 17.4178 17.1667L17.4178 20.3333C17.4178 21.3919 18.2756 22.25 19.3339 22.25C20.3921 22.25 21.25 21.3919 21.25 20.3333L21.25 19.1L19.267 19.1" strokeWidth={1.5 * k}/>
    </svg>
  )
}

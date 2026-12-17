import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileSql({ size = 24, ...props }: IconProps) {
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
      <path d="M6.6344 16.668L6.5869 16.533C6.3 15.717 5.5332 15.25 4.6714 15.25C3.6168 15.25 2.755 16.067 2.755 17.117C2.755 19.567 6.5869 17.933 6.5869 20.383C6.5869 21.433 5.7251 22.25 4.6714 22.25C3.8087 22.25 3.0429 21.783 2.755 20.967L2.7072 20.8317M12.002 15.25C13.0602 15.25 13.9181 16.1081 13.9181 17.1667L13.9181 20.3333C13.9181 21.3919 13.0602 22.25 12.002 22.25C10.9438 22.25 10.0859 21.3919 10.0859 20.3333L10.0859 17.1667C10.0859 16.1081 10.9438 15.25 12.002 15.25ZM12.236 19.9456L14.0673 22.4544M17.4178 14.5L17.4178 22.25L22 22.25" strokeWidth={1.5 * k}/>
    </svg>
  )
}

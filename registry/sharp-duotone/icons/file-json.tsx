import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileJson({ size = 24, ...props }: IconProps) {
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
      <path d="M8.75 15.2498L8 15.2499C7 15.2499 6.5 15.7499 6.5 16.4999L6.5 17.7499C6.5 18.2999 5.75 18.7499 4.75 18.7499C5.75 18.7499 6.5 19.1999 6.5 19.7499L6.5 20.9999C6.5 21.7499 7 22.2499 8 22.2499L8.75 22.25M15.25 15.2498L16 15.2499C17 15.2499 17.5 15.7499 17.5 16.4999L17.5 17.7499C17.5 18.2999 18.25 18.7499 19.25 18.7499C18.25 18.7499 17.5 19.1999 17.5 19.7499L17.5 20.9999C17.5 21.7499 17 22.2499 16 22.2499L15.25 22.25" strokeWidth={1.5 * k}/>
    </svg>
  )
}

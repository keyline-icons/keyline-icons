import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileJpg({ size = 24, ...props }: IconProps) {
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
      <path d="M6.5834 14.5L6.5834 20.3333C6.5834 21.3919 5.7253 22.25 4.6667 22.25C3.6082 22.25 2.7501 21.3919 2.7501 20.3333L2.75 19.5833M10.0829 23L10.0829 15.25L11.8859 15.25C13.007 15.25 13.9158 16.1589 13.9158 17.28C13.9158 18.4011 13.007 19.31 11.8859 19.31L10.0829 19.31M21.099 16.3906L20.9937 16.208C20.5601 15.4562 19.6755 15.0896 18.8372 15.3142C17.999 15.5389 17.4163 16.2988 17.4168 17.1667L17.4168 20.3333C17.4168 21.3919 18.2749 22.25 19.3334 22.25C20.3919 22.25 21.25 21.3919 21.25 20.3333L21.25 19.1L19.2667 19.1" strokeWidth={1.5 * k}/>
    </svg>
  )
}

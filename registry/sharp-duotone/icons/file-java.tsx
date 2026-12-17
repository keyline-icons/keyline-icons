import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileJava({ size = 24, ...props }: IconProps) {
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
      <path d="M4.2556 14.5L4.2556 21C4.2556 21.6904 3.6947 22.25 3.0029 22.25C2.311 22.25 1.7501 21.6904 1.7501 21L1.75 20.25M7.6463 22.3435L8.9158 15.25L9.918 15.25L11.1875 22.3435M7.9387 20.71L10.8951 20.71M13.5058 15.1513L14.954 22.25L16.4023 15.1513M18.7206 22.3435L19.9901 15.25L20.9923 15.25L22.2617 22.3435M19.0129 20.71L21.9694 20.71" strokeWidth={1.5 * k}/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function FileHeic({ size = 24, ...props }: IconProps) {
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
      <path d="M1.75 14.4991L1.75 22.9991M5.3338 14.4991L5.3338 22.9991M1.75 18.7491L5.3338 18.7491M12.4833 15.2491L8.9175 15.2491L8.9175 22.2491L12.4833 22.2491M8.9175 18.7491L11.9202 18.7491M15.3171 14.4991L15.3171 22.9991M22.3542 16.3091L22.245 16.1241C21.8397 15.4377 21.0127 15.1029 20.229 15.308C19.4453 15.513 18.9005 16.2068 18.9008 16.9991L18.9008 20.4991C18.9005 21.2915 19.4453 21.9853 20.229 22.1903C21.0127 22.3954 21.8397 22.0606 22.245 21.3741L22.3542 21.1892" strokeWidth={1.5 * k}/>
    </svg>
  )
}

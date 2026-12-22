import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function CameraMovie({ size = 24, ...props }: IconProps) {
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
      <path d="M1 7C1 5.3491 1.6727 3.842 2.7574 2.7574C3.842 1.6727 5.3491 1 7 1C8.0894 1 9.1161 1.2929 10.0001 1.8038C10.9085 1.2794 11.9428 1 13 1C14.6509 1 16.158 1.6727 17.2426 2.7574C18.3273 3.842 19 5.3491 19 7C19 8.4853 18.449 9.9038 17.4785 10.9928L21.6557 9.4611C21.9625 9.3487 22.3048 9.3931 22.5726 9.5802C22.8404 9.7672 23 10.0733 23 10.4L23 17.6C23 17.9267 22.8404 18.2328 22.5726 18.4198C22.3048 18.6069 21.9625 18.6513 21.6557 18.5389L17 16.8318L17 17C17 17.5523 16.5523 18 16 18L4 18C3.4477 18 3 17.5523 3 17L3 11.4721C1.734 10.3397 1 8.7144 1 7ZM13 7C13 8.0669 12.7157 9.0994 12.1958 10L15.6458 10C16.5035 9.2439 17 8.1538 17 7C17 5.8895 16.5534 4.8966 15.8284 4.1716C15.1034 3.4466 14.1105 3 13 3C12.5427 3 12.0921 3.0783 11.6666 3.2287C12.4998 4.2598 13 5.5764 13 7ZM4.3542 10L9.6458 10C10.5035 9.2439 11 8.1538 11 7C11 5.8895 10.5534 4.8966 9.8284 4.1716C9.1034 3.4466 8.1105 3 7 3C5.8895 3 4.8966 3.4466 4.1716 4.1716C3.4466 4.8966 3 5.8895 3 7C3 8.1538 3.4965 9.2439 4.3542 10ZM8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M10 17L5.3014 22.3394M10 17L14.6986 22.3394"/>
    </svg>
  )
}

import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function MailOff({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M19 21C19.5869 21 20.1443 20.8736 20.6465 20.6465L12.2023 12.2023C12.1352 12.2083 12.0677 12.2113 12 12.2113C11.5868 12.2113 11.1812 12.0995 10.8263 11.8879L2.3926 8.2577C2.2685 8.2047 2.135 8.1774 2 8.1774C1.4477 8.1774 1 8.6251 1 9.1774L1 17C1 19.2091 2.7909 21 5 21ZM2.1253 5.9653L8.8672 8.8672L3.3538 3.3538C2.5975 3.6952 1.9527 4.2694 1.527 5.0142C1.5266 5.0257 1.5264 5.0373 1.5264 5.0489C1.5264 5.4462 1.7614 5.8058 2.1253 5.9653ZM22 8.1774C21.865 8.1774 21.7315 8.2047 21.6074 8.2577L15.8637 10.73C15.8623 10.7306 15.8609 10.7312 15.8595 10.7318L15.2407 10.9981L21.2929 17.0503C21.5789 17.3363 22.009 17.4218 22.3827 17.267C22.7564 17.1122 23 16.7476 23 16.3431L23 9.1774C23 8.6251 22.5523 8.1774 22 8.1774ZM22.473 5.0142C21.7607 3.7681 20.4353 2.9994 19 3L9.6569 3C9.2524 3 8.8878 3.2436 8.733 3.6173C8.5782 3.991 8.6637 4.4211 8.9497 4.7071L13.7185 9.4759L15.073 8.893L21.8747 5.9653C22.2386 5.8058 22.4736 5.4462 22.4736 5.0489C22.4736 5.0373 22.4734 5.0258 22.473 5.0142Z" fill="currentColor" fillOpacity="0.4" fillRule="evenodd" clipRule="evenodd" stroke="none"/>
      <path d="M2 2L22 22"/>
    </svg>
  )
}

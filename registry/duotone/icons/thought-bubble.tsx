import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function ThoughtBubble({ size = 24, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3.8426 3.9339C4.4868 2.8502 5.4726 1.9683 6.6979 1.4592C8.8757 0.5544 11.3518 1.0164 13.0521 2.5746C14.6076 1.8013 16.4584 1.8017 18.0314 2.6172C19.7013 3.4829 20.8009 5.1339 20.9756 6.9812C22.98 8.4616 23.6079 11.2363 22.3544 13.4574C21.1284 15.63 18.5186 16.5353 16.2495 15.6842C15.1005 16.604 13.6453 17.0749 12.1593 16.9903C10.7486 16.9101 9.4221 16.3357 8.4039 15.3844C7.0598 16.1215 5.4309 16.2092 3.9942 15.58C2.2605 14.8208 1.1041 13.1476 1.0066 11.2574C0.9203 9.5817 1.6792 7.9901 2.9999 7C2.9994 5.9018 3.3005 4.8457 3.8426 3.9339Z" fill="currentColor" fillOpacity="0.4"/>
      <path d="M7.5 19C8.3284 19 9 19.6716 9 20.5C9 21.3284 8.3284 22 7.5 22C6.6716 22 6 21.3284 6 20.5C6 19.6716 6.6716 19 7.5 19ZM3 21C3.5523 21 4 21.4477 4 22C4 22.5523 3.5523 23 3 23C2.4477 23 2 22.5523 2 22C2 21.4477 2.4477 21 3 21Z" fill="currentColor"/>
    </svg>
  )
}

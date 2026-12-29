import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function WineOff({ size = 24, ...props }: IconProps) {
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
      <path d="M16.5649 16.5649C15.888 16.8496 15.1574 17 14.4141 17L13 17L13 21L14.9571 21C15.5093 21 15.9571 21.45 15.9571 22C15.9571 22.55 15.5093 23 14.9571 23L9.043 23C8.4907 23 8.043 22.55 8.043 22C8.043 21.45 8.4907 21 9.043 21L11 21L11 17L9.586 17C8.3738 17 7.1953 16.6 6.2285 15.87C4.2626 14.37 3.4993 11.75 4.335 9.42L5.6768 5.6768ZM9.4375 1L14.5615 1C15.8201 1 16.9322 1.8 17.3555 2.98L19.6651 9.42L19.7383 9.64C20.1302 10.8933 20.0725 12.213 19.6246 13.3883C19.5022 13.7045 19.2292 13.9386 18.8976 14.0095C18.566 14.0804 18.2211 13.9785 17.9814 13.7387L7.4403 3.1976C7.2449 3.0023 7.1391 2.7348 7.1479 2.4587C7.1567 2.1826 7.2793 1.9224 7.4859 1.7389C8.0137 1.2744 8.7006 1 9.4375 1Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M6.4597 6.4597L5.2764 9.76C4.5863 11.68 5.219 13.84 6.8345 15.07C7.6282 15.67 8.5935 16 9.5857 16L14.4144 16C14.8826 16 15.3448 15.9265 15.7858 15.7858M12 16L12 22M12 22L9.0429 22M12 22L14.9571 22M2 2L22 22"/>
    </svg>
  )
}

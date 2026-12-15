import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function SharkFin({ size = 24, ...props }: IconProps) {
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
      <path d="M16 14.5C16.36 14.121 16.776 13.807 17.228 13.566L18.069 13.025C17.12 11.553 16.589 9.752 16.6 8.006C16.607 6.844 16.841 5.704 17.302 4.679C17.6 4.015 17.491 3.233 17.022 2.677C16.554 2.12 15.802 1.879 15.097 2.06C12.662 2.684 10.276 3.694 8.328 5.459C6.198 7.39 4.84 10.028 4.507 12.884L5.5 13C6.823 13 8.088 13.54 9 14.5C9.912 15.46 11.177 16 12.5 16C13.823 16 15.088 15.46 16 14.5Z" fill="currentColor" fillOpacity="0.4" stroke="none"/>
      <path d="M5.5 13C5.8055 10.3845 7.049 7.9685 9 6.2C10.7866 4.5805 13.0098 3.6267 15.345 3.0282C15.6799 2.9424 16.0344 3.056 16.257 3.3205C16.4796 3.5851 16.531 3.9537 16.3893 4.2691C15.8668 5.431 15.6079 6.708 15.6 8C15.5881 9.9498 16.172 11.9273 17.228 13.5664M2 14.5C2.9123 13.54 4.1772 13 5.5 13C6.8228 13 8.0877 13.54 9 14.5C9.9123 15.46 11.1772 16 12.5 16C13.8228 16 15.0877 15.46 16 14.5C16.9123 13.54 18.1772 13 19.5 13C20.4 13 21.3 13.25 22 13.7M2 19.5C2.9123 18.54 4.1772 18 5.5 18C6.8228 18 8.0877 18.54 9 19.5C9.9123 20.46 11.1772 21 12.5 21C13.8228 21 15.0877 20.46 16 19.5C16.9123 18.54 18.1772 18 19.5 18C20.4 18 21.3 18.25 22 18.7"/>
    </svg>
  )
}

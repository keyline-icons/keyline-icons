import type { SVGProps } from "react"

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Rendered box in px, set as both width and height. Defaults to 24. */
  size?: number | string
}

export function Stocking({ size = 24, ...props }: IconProps) {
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
      <path d="M5.4841 5.7851L17.2376 3.9234L18.0196 8.8619L6.2661 10.7235ZM16.4 9.1175L16.4 13.2C16.4 14.38 17.2 15.42 17.2 16.6C17.2 17.9423 16.0898 18.92 14.9 19.6C13.3163 20.5051 11.5732 21.0766 9.8 21.5C8.6177 21.7823 7.4161 22 6.2 22C4.5166 22 3 20.8909 3 19.3C3 18.2987 3.7002 17.4684 4.6 17C5.7007 16.427 7.0834 16.3551 7.9 15.4C8.5028 14.695 8.6 13.7285 8.6 12.8L8.6 10.3538M16.1267 4.0994C16.1885 3.8999 16.2709 3.7049 16.3742 3.5175C16.9413 2.4882 18.053 1.8631 19.2094 2.0256C20.347 2.1855 21.1395 3.2373 20.9797 4.3748C20.8319 5.4262 19.9959 6.1913 19.073 6.7324C18.6598 6.9747 18.2272 7.181 17.7801 7.3495"/>
    </svg>
  )
}

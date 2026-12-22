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
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M7.4594 5.4722L15.5584 4.1894C16.6494 4.0166 17.6739 4.7609 17.8467 5.8519L18.0031 6.8396C18.1759 7.9306 17.4316 8.955 16.3406 9.1278L8.2416 10.4106C7.1506 10.5834 6.1261 9.8391 5.9533 8.7481L5.7969 7.7604C5.6241 6.6694 6.3684 5.645 7.4594 5.4722ZM16.4 9.1175L16.4 13.2C16.4 14.38 17.2 15.42 17.2 16.6C17.2 17.9423 16.0898 18.92 14.9 19.6C13.3163 20.5051 11.5732 21.0766 9.8 21.5C8.6177 21.7823 7.4161 22 6.2 22C4.5166 22 3 20.8909 3 19.3C3 18.2987 3.7002 17.4684 4.6 17C5.7007 16.427 7.0834 16.3551 7.9 15.4C8.5028 14.695 8.6 13.7285 8.6 12.8L8.6 10.3538M16.1035 4.1779C16.1673 3.951 16.2574 3.7294 16.3742 3.5175C16.9413 2.4882 18.053 1.8631 19.2094 2.0256C20.347 2.1855 21.1395 3.2373 20.9797 4.3748C20.8319 5.4262 19.9959 6.1913 19.073 6.7324C18.7359 6.9301 18.3858 7.1038 18.0255 7.2526"/>
    </svg>
  )
}

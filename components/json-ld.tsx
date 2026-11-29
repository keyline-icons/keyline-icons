/**
 * A JSON-LD block, server-rendered in the body as the icon and home pages do
 * it. `<` is escaped so no string inside can close the script element.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}

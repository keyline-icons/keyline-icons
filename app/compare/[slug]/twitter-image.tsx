/**
 * Each set's own card under the name X looks for. `alt`, `size` and `contentType`
 * come across too: Next reads them off this module. The address is a hash of
 * this file's text, so a new picture needs a new word here, or X keeps the old.
 */
export {
  default,
  alt,
  size,
  contentType,
  // Without it this copy is drawn on request, where `public/` is not on disk.
  generateStaticParams,
} from "./opengraph-image"

/** Facts about the page for search engines. Visitors never see this. */
export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text can close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

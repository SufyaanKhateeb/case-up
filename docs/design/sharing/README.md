# Social sharing preview

Homepage metadata now supplies explicit public Open Graph image/title/description
and a large Twitter card. Absolute image URLs use the existing production domain,
https://sufyaankhateeb.site. Case studies keep their own title, description and URL
while using the shared branded image. This does not change deployment settings.

/share-image is a static PNG generated at build time with Next.js ImageResponse,
1200×630, approximately266KB. It embeds the local character poster and signature;
no remote asset or browser rendering is needed by a crawler. The image uses
ImageResponse's bundled sans-serif font: Next14's image renderer rejected the
site's variable Funnel font, so no external font was introduced. The page itself
continues using the locally hosted Funnel Display font.

Reference: https://jellykit.site/ uses a1200×630 og.png, Open Graph metadata and a
summary_large_image Twitter card. Its design/content were not copied.
Next14 API: https://nextjs.org/docs/14/app/api-reference/functions/image-response

Validation: actual local PNG visually inspected; HTTP200 image/png with PNG header
and1200×630 dimensions checked. npm run test:sharing verifies server-rendered tags
using a WhatsApp user agent on homepage and Placement App case study. Lint,
TypeScript,46 existing tests and a clean-source production build passed. The final
absolute image URL was verified by the local sharing check after the build.
No actual WhatsApp message was sent and production was not deployed. WhatsApp must
be able to reach the deployed page/image; previously shared URLs can retain cached
previews. preview.png is the verified local response.

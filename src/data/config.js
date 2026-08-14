// -------------------------------------------------------------
// SHAXIAO — global site configuration
// Edit these values to reconfigure brand contact + enquiry flow
// -------------------------------------------------------------

export const SITE = {
  name: 'SHAXIAO',
  tagline: 'Furniture · Objects · Spaces',
  // Used to build "Request Quote" / "Start an Enquiry" links.
  // Replace with the real business WhatsApp number (with country code, no +, no spaces).
  whatsappNumber: '8613800000000',
  email: 'sales@shaxiao-furniture.com',
  location: 'Foshan, Guangdong · China',
  instagram: 'https://instagram.com',
}

export function buildEnquiryLink(message) {
  const text = encodeURIComponent(message || `Hello SHAXIAO, I'd like to enquire about your collections.`)
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`
}

import { buildEnquiryLink } from '../data/config'

export default function WhatsAppFloat() {
  const enquiryMessage =
    "Hello SHAXIAO, I'd like to enquire about your furniture collections."

  return (
    <a
      href={buildEnquiryLink(enquiryMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact SHAXIAO on WhatsApp"
      className="fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_35px_rgba(0,0,0,0.3)] md:bottom-7 md:right-7"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-7 w-7"
        aria-hidden="true"
      >
        <path
          d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.44 1.73 6.34L3.1 29l6.84-1.59A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z"
          fill="currentColor"
        />
        <path
          d="M11.18 9.82c.27-.3.57-.31.87-.31.22 0 .44.02.64.03.2.01.48-.08.75.57.27.65.91 2.23.99 2.39.08.16.13.35.03.57-.1.22-.15.35-.3.54-.15.19-.31.43-.44.57-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12.99 2.07 1.3 2.37 1.45.3.15.47.13.64-.08.17-.21.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.08.13.08.76-.18 1.46-.26.7-1.51 1.34-2.08 1.42-.53.08-1.2.11-1.94-.12-.45-.14-1.03-.34-1.78-.67-3.14-1.36-5.18-4.54-5.34-4.76-.15-.22-1.27-1.69-1.27-3.23 0-1.54.8-2.29 1.08-2.46Z"
          fill="#25D366"
        />
      </svg>
    </a>
  )
}
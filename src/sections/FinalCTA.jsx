import RevealText, { RevealLine } from '../components/RevealText'
import { buildEnquiryLink } from '../data/config'

export default function FinalCTA() {
  return (
    <section id="contact" className="relative bg-ivory">
      <div className="mx-auto max-w-[1800px] px-5 md:px-10 py-24 md:py-40 flex flex-col items-center text-center">
        <RevealText as="p" className="eyebrow text-bronze mb-6">
          <RevealLine>Start a Project</RevealLine>
        </RevealText>
        <RevealText as="h2" className="heading-hero text-[13vw] sm:text-6xl md:text-8xl leading-[0.92]">
          <RevealLine>Let's create</RevealLine>
          <RevealLine>your next space.</RevealLine>
        </RevealText>

        <p className="mt-8 max-w-md text-charcoal/60 leading-relaxed">
          For collections, projects and international enquiries — our team
          responds within one business day.
        </p>

        <a
          href={buildEnquiryLink()}
          target="_blank"
          rel="noreferrer"
          className="group mt-12 inline-flex items-center gap-4 bg-charcoal text-ivory px-10 py-5 eyebrow hover:bg-bronze transition-colors duration-500"
        >
          Start an Enquiry
          <svg width="20" height="10" viewBox="0 0 20 10" fill="none" className="group-hover:translate-x-1 transition-transform duration-400">
            <path d="M0 5H19M19 5L14.5 0.5M19 5L14.5 9.5" stroke="currentColor" />
          </svg>
        </a>
      </div>
    </section>
  )
}

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

type FAQItem = {
  question: string
  answer: string
}

type FAQAccordionProps = {
  items: FAQItem[]
  title?: string
  eyebrow?: string
}

export function FAQAccordion({
  items,
  title = "Common questions",
  eyebrow = "FAQ",
}: FAQAccordionProps) {
  return (
    <section className="relative bg-abyss">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <p
          className="eyebrow mb-6 text-bio"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          {eyebrow}
        </p>
        <h2
          className="mb-12 font-display text-4xl text-bone md:text-5xl"
          style={{ fontFamily: "var(--font-fraunces)" }}
        >
          {title}
        </h2>

        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-b border-bone-dim/10"
            >
              <AccordionTrigger
                className="cursor-pointer py-6 text-left text-lg text-bone transition-colors hover:text-bio hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bio focus-visible:ring-offset-2 focus-visible:ring-offset-abyss md:text-xl"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent
                className="pb-6 text-base leading-relaxed text-bone-dim/85"
                style={{ fontFamily: "var(--font-plex)" }}
              >
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export default FAQAccordion

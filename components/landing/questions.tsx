import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const faqs = [
  {
    question: "How are Visitors counted?",
    answer:
      "One row per Visitor per Link, keyed by IP address. A repeat visit from the same IP only refreshes that Visitor's last-seen time, and the same IP on a different Link counts as a separate Visitor.",
  },
  {
    question: "Do you count clicks?",
    answer:
      "No. There is no click counter and no click-event log — unique Visitors are the only metric, so one person clicking ten times still counts once.",
  },
  {
    question: "What does a Visitor row keep?",
    answer:
      "The raw IP, first-seen and last-seen timestamps, and from the first visit only: device (browser · OS · type), referrer, and user-agent. Bots are recorded too and can be filtered later from the stored user-agent.",
  },
  {
    question: "Do Visitors need an account?",
    answer:
      "No. Anyone can open a short Link and is redirected straight to the destination; tracking never asks them to sign in.",
  },
  {
    question: "How many Links can I have?",
    answer:
      "Up to 5 active Links per User, and the same URL can't be shrinked twice by the same User. Deleting a Link also deletes its Visitor rows.",
  },
];

const splitLayout =
  "mx-4 grid grid-cols-1 gap-10 py-16 md:mx-auto md:max-w-2xl md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12 md:py-20 xl:max-w-6xl";

export function Questions() {
  return (
    <section className="border-border border-t" aria-labelledby="faq-title">
      <div className={splitLayout}>
        <div className="flex flex-col gap-2">
          <h2
            id="faq-title"
            className="font-heading text-2xl leading-8 font-semibold tracking-tight"
          >
            Questions.
          </h2>
          <p className="text-muted-foreground text-base">
            The short version of how Links and Visitors work.
          </p>
        </div>

        <div className="border-border border-t">
          <Accordion type="single" collapsible defaultValue={faqs[0].question}>
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

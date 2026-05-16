import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { layoutStyles, textStyles } from "@/constants/styles";
import { contactPageContent } from "@/data/contact";

export function ContactPageContent() {
  return (
    <main className={`${layoutStyles.pageWidth} ${layoutStyles.pagePadding} py-16 sm:py-24 lg:py-28`}>
      <section className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(380px,0.65fr)]">
        <div>
          <Reveal>
            <p className={textStyles.eyebrow}>{contactPageContent.eyebrow}</p>
            <h1 className="mt-8 max-w-4xl font-serif text-5xl leading-[0.95] text-zinc-50 sm:text-7xl lg:text-8xl">
              {contactPageContent.title}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-300">
              {contactPageContent.description}
            </p>
            <ContactChannels />
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </section>
    </main>
  );
}

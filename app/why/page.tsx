import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { whyUsHighlights, whyUsSections, workingProcess } from "@/constants";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Us | BIGRIYO",
  description: "Get to know the reasons to choose BIGRIYO."
};

const WhyUs = () => {
  return (
    <>
      <Ribbon name="Why Us" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Why Choose BIGRIYO?"
          subHeading="Get to know the reasons to choose BIGRIYO and how we proceed with the services we provide."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {whyUsHighlights.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-border bg-card/70 shadow-xs transition-colors hover:border-secondary/40">
              <div className="hidden md:block text-center px-5 py-4">
                <p className="font-bold tracking-tight text-xl">{item.value}</p>
                <p className="mt-0.5 font-medium text-muted-foreground text-sm">{item.label}</p>
              </div>
              <div className="flex items-center gap-2 md:hidden text-sm font-medium p-2">
                <div className="bg-secondary rounded-md p-2">
                  <Image width={20} height={20} src="/icons/check.svg" alt="check" className="object-cover" />
                </div>
                <span>
                  {item.value} {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 lg:mt-12 space-y-4 lg:space-y-12">
          {whyUsSections.map((section) => (
            <section
              key={section.step}
              className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 items-center rounded-xl border border-border bg-card p-4 md:p-8">
              <div className={`space-y-4 leading-relaxed ${section.reverse ? "lg:order-1" : "lg:order-2"}`}>
                <div className="flex flex-col items-start gap-4">
                  <p className="text-5xl font-black text-secondary opacity-50">{section.step}</p>
                  <p className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-xs font-semibold tracking-wide text-secondary uppercase">
                    {section.tag}
                  </p>
                </div>
                <h2 className="text-xl font-bold tracking-wide md:text-2xl lg:text-3xl">{section.title}</h2>
                <p className="text-sm md:text-base">{section.description}</p>
                <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="text-sm font-medium text-foreground">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`${section.reverse ? "lg:order-2" : "lg:order-1"} relative h-60 lg:h-full w-full border border-border rounded-md overflow-hidden`}>
                <Image
                  fill
                  src={section.image}
                  alt={section.alt}
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="aspect-square object-cover"
                />
              </div>
            </section>
          ))}
        </div>
        <section className="mt-12 md:mt-24">
          <div className="flex items-center gap-2">
            <div className="h-2 w-12 rounded-full bg-secondary/80"></div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Simple Process</h3>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold my-4">How BIGRIYO Works</h2>
          <p className="md:text-lg font-medium mb-4 md:mb-12">
            From broken to smooth operation in three straightforward steps.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {workingProcess.map((step) => (
              <div
                key={step.number}
                className="relative rounded-md border border-border bg-card p-6 text-card-foreground shadow-xs">
                <div className="mb-4 flex h-8 w-8 items-center justify-center rounded bg-secondary text-base font-bold text-secondary-foreground">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 mt-8 rounded-lg bg-secondary text-secondary-foreground">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-semibold">Ready to Book Something?</h3>
            <p className="text-sm md:text-base leading-relaxed">
              BIGRIYO provides a wide collection of repairing services that you can book from your home with ease. We
              are also offering fair discounts.
            </p>
          </div>
          <Link
            href="/book"
            className="shrink-0 border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
            Book a Service
          </Link>
        </div>
      </div>
    </>
  );
};

export default WhyUs;

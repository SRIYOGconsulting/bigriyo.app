import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { coreValues, hiringSteps, perks } from "@/constants";
import { impactStats, openPositions } from "@/data";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Your Career | BIGRIYO",
  description: "Join BIGRIYO for a chance of an excellent career."
};

const Career = () => {
  return (
    <>
      <Ribbon name="Career" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Job Opportunities at BIGRIYO"
          subHeading="Join our growing team of skilled technicians and professionals. Explore open roles and build a rewarding career."
        />
        <h3 className="text-3xl md:text-4xl font-black">Get Hired Today</h3>
        <div className="flex flex-col md:flex-col-reverse gap-4 my-4">
          <div className="relative h-80 md:h-104 rounded-lg overflow-hidden shadow-md">
            <Image fill src="/career/1.webp" alt="BIGRIYO Beginning" sizes="100vw" className="object-cover" priority />
          </div>
          <p className="leading-relaxed">
            Join Nepal's leading repair service aggregator and help us transform how home and business maintenance
            services are delivered. At BIGRIYO, we leverage technology and AI to connect skilled professionals with
            customers across Kathmandu and beyond. If you are passionate about building smart, transparent, and
            impact-driven solutions, we would love to have you on our team.
          </p>
        </div>
        <p className="leading-relaxed">
          We are constantly looking for creative, energetic, and goal-oriented individuals who want to make a real
          impact in Nepal's service ecosystem. Whether your background is in technology, operations, customer support,
          or marketing, BIGRIYO offers an inclusive environment where your ideas can drive positive change and redefine
          service reliability.
        </p>

        <section className="my-12">
          <h3 className="text-2xl font-bold mb-2">Why Join BIGRIYO?</h3>
          <p className="text-muted-foreground mb-6">
            Our culture is built on trust, speed, and solving real problems for Nepali households and businesses.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground p-6 rounded-lg border border-border shadow-md space-y-2">
                <h4 className="text-xl font-semibold">{value.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
            <div>
              <h3 className="text-2xl font-bold">Current Openings</h3>
              <p className="text-muted-foreground text-sm mt-1">
                Explore roles across our Kathmandu office and remote-friendly teams.
              </p>
            </div>
            <span className="text-xs font-medium bg-muted text-muted-foreground px-3 py-1 rounded-full w-fit">
              {openPositions.length} Open Roles
            </span>
          </div>

          {openPositions.length === 0 ? (
            <div className="text-center px-4 py-16 rounded-2xl border border-dashed border-border">
              <h3 className="text-md lg:text-lg font-medium text-muted-foreground mt-2 mb-4">No Job Openings.</h3>
              <p className="text-muted-foreground text-sm">
                Try Again Later or Contact{" "}
                <Link href="mailto:jobs@sriyog.com" className="text-primary">
                  jobs@sriyog.com
                </Link>
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {openPositions.map((job, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-lg border border-border">
                  <div className="space-y-2 md:space-y-1">
                    <h4 className="text-lg font-semibold">{job.role}</h4>
                    <div className="flex flex-wrap items-center gap-1 md:gap-3 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{job.department}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                      <span className="hidden md:block">•</span>
                      <span className="hidden md:block">{job.type}</span>
                    </div>
                  </div>
                  <Link
                    href={`/application?role=${encodeURIComponent(job.role)}`}
                    className="text-center px-4 py-2 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground">
                    Apply Now
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="my-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
            <div>
              <h3 className="text-2xl font-bold">BIGRIYO Impact at a Glance</h3>
              <p className="text-muted-foreground text-sm mt-1">
                Growing our network of skilled service providers and reliable repairs every day.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground p-6 rounded-lg border border-border shadow-sm space-y-2">
                <p className="text-3xl font-extrabold">{stat.value}</p>
                <h4 className="font-semibold">{stat.label}</h4>
                <p className="text-xs md:text-sm leading-relaxed text-muted-foreground">{stat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-12">
          <h3 className="text-2xl font-bold mb-2">Perks & Benefits</h3>
          <p className="text-muted-foreground text-sm mb-6">
            We take care of our team so they can focus on doing their best work.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, index) => (
              <div key={index} className="space-y-1">
                <h4 className="font-semibold text-base flex items-center gap-2">{perk.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{perk.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-12">
          <h3 className="text-2xl font-bold mb-2">Our Hiring Process</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Transparent, fast, and designed to let your skills shine.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hiringSteps.map((item, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground p-4 rounded-lg border border-border shadow-sm space-y-2">
                <p className="text-3xl font-extrabold text-primary/50">{item.step}</p>
                <h4 className="font-semibold text-lg">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 mt-8 rounded-lg bg-secondary text-secondary-foreground">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-semibold">Seeking an Internship?</h3>
            <p className="text-sm md:text-base leading-relaxed">
              SRIYOG Consulting also provides internship opportunities on various fields. Check it out and see what
              fits.
            </p>
          </div>
          <Link
            href="/internship"
            className="shrink-0 border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
            View Internship
          </Link>
        </div>
      </div>
    </>
  );
};

export default Career;

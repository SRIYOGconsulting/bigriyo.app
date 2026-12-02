import { teamMembers } from "@/constants";
import Ribbon from "@/components/ui/Ribbon";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Our Team | BIGRIYO",
  description: "Get to know the team behind BIGRIYO."
};

const Team = () => {
  return (
    <>
      <Ribbon name="Our Team" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Meet Our Team"
          subHeading="People that build up the digital interfaces and various platforms for all our services."
        />
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-12 items-center lg:items-start border border-border rounded-lg shadow-md p-4 lg:p-8">
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40 md:w-56 md:h-56">
              <Image
                fill
                alt="Team Head"
                src="/team/head.webp"
                className="rounded-full object-cover shadow-lg"
                sizes="(max-width: 768px) 160px, 224px"
              />
            </div>
            <h2 className="text-xl md:text-2xl font-bold mt-4">Dipkiran</h2>
            <p className="leading-relaxed">Full Stack Web Developer</p>
          </div>
          <div className="leading-relaxed text-center lg:text-left">
            <h1 className="font-semibold text-2xl md:text-3xl hidden lg:block mb-4">About Dipkiran</h1>
            <div className="space-y-4 text-sm md:text-lg">
              <p>
                He has built a strong foundation in modern JavaScript frameworks and backend systems, gaining practical
                industry experience as a Web Development Intern at <strong>SRIYOG</strong>.
              </p>
              <p>
                During his internship, he led the complete frontend development of the <strong>BIGRIYO</strong> website,
                bringing the user interface and client-side experience to life.
              </p>
              <p className="hidden lg:block">
                Committed to continuous learning, he enjoys solving complex engineering problems and turning ideas into
                intuitive, scalable products.
              </p>
              <section className="flex items-center justify-center lg:justify-start gap-2">
                {["x", "linkedin"].map((social) => (
                  <Link
                    key={social}
                    href={`https://${social}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex items-center justify-center rounded-full bg-muted hover:bg-accent transition-colors shrink-0">
                    <Image
                      width={32}
                      height={32}
                      src={`/icons/${social}.svg`}
                      alt={social}
                      className="object-contain p-2 dark:invert"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </section>
            </div>
          </div>
        </div>

        {/* TEAM GRID */}
        <h3 className="font-semibold text-center text-xl md:text-3xl mt-8 mb-4">Our Team Members</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col items-center rounded-lg p-4 border border-border shadow-md hover:-translate-y-1 transition">
              <div className="relative w-32 h-32 md:w-48 md:h-48">
                <Image
                  fill
                  src={member.image}
                  alt={member.name}
                  sizes="(max-width:768px) 128px, 192px"
                  className="rounded-full object-cover shadow-md"
                />
              </div>
              <h3 className="font-semibold mt-4 text-lg">{member.name}</h3>
              <p className="text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Team;

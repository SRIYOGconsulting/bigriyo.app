import { teamMembers } from "@/data";
import Ribbon from "@/components/ui/Ribbon";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | BIGRIYO",
  description: "Get to know the team behind BIGRIYO."
};

const Team = () => {
  return (
    <>
      <Ribbon name="Our Team" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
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
          <div className="leading-relaxed">
            <h1 className="font-semibold text-2xl md:text-3xl text-center lg:text-left hidden lg:block mb-4">
              About Dipkiran
            </h1>
            <p className="leading-relaxed text-sm md:text-lg">Dipkiran Shrestha is awesome.</p>
          </div>
        </div>

        {/* TEAM GRID */}
        <h3 className="font-semibold text-center text-xl md:text-3xl mt-8 mb-4">Our Team Members</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col items-center rounded-lg p-4 border border-border shadow-md hover:-translate-y-1 transition">
              <Image
                width={196}
                height={196}
                src={member.image}
                alt={member.name}
                className="rounded-full object-cover shadow-md w-32 h-32 md:w-48 md:h-48"
              />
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

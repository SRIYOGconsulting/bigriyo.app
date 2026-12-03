import GlossaryClient from "@/components/glossary/GlossaryClient";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";

export const metadata = {
  title: "Glossary | BIGRIYO",
  description: "Browse our dictionary and technical terms alphabetically."
};

const Glossary = () => {
  return (
    <>
      <Ribbon name="Glossary" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Our Glossary"
          subHeading="Key terms, clearly defined. Everything you need to know to navigate our platform with confidence."
        />
        <GlossaryClient />
      </div>
    </>
  );
};

export default Glossary;

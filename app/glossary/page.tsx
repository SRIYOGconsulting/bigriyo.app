import GlossaryClient from "@/components/glossary/GlossaryClient";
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
        <GlossaryClient />
      </div>
    </>
  );
};

export default Glossary;

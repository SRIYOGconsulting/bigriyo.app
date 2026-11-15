import FontSizeChanger from "@/components/ribbon/FontSizeChanger";

type RibbonProps = {
  name: string;
  showFontSize: boolean;
};

const Ribbon: React.FC<RibbonProps> = ({ name, showFontSize }) => {
  return (
    <div className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4 lg:px-0 md:py-8 lg:py-12 w-full">
        <h1 className="text-xl md:text-2xl lg:text-4xl font-semibold">{name}</h1>
        {showFontSize && <FontSizeChanger />}
      </div>
    </div>
  );
};

export default Ribbon;

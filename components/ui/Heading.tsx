interface HeadingProps {
  heading: string;
  subHeading: string;
}

const Heading: React.FC<HeadingProps> = ({ heading, subHeading }) => {
  return (
    <header className="text-center my-4 md:my-8 lg:my-12 space-y-2">
      <h1 className="text-xl md:text-2xl lg:text-4xl font-extrabold">{heading}</h1>
      <p className="text-sm md:text-base lg:text-lg lg:font-bold text-muted-foreground">{subHeading}</p>
    </header>
  );
};

export default Heading;

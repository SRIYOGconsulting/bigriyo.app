interface HeadingProps {
  heading: string;
  subHeading: string;
}

const Heading: React.FC<HeadingProps> = ({ heading, subHeading }) => {
  return (
    <header className="text-center my-4 md:my-8 lg:my-12">
      <h1 className="text-xl md:text-3xl font-bold">{heading}</h1>
      <p className="text-sm md:text-base text-muted-foreground mt-2">{subHeading}</p>
    </header>
  );
};

export default Heading;

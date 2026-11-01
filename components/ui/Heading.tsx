interface HeadingProps {
  heading: string;
  subHeading: string;
  className?: string;
}

const Heading: React.FC<HeadingProps> = ({ heading, subHeading, className = "" }) => {
  return (
    <header className={`${className} space-y-2 text-center mb-4 md:mb-8`}>
      <h1 className="text-xl md:text-3xl font-bold">{heading}</h1>
      <p className="hidden md:block text-muted-foreground">{subHeading}</p>
    </header>
  );
};

export default Heading;

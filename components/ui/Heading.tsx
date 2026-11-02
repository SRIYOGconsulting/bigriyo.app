interface HeadingProps {
  heading: string;
  subHeading: string;
  className?: string;
}

const Heading: React.FC<HeadingProps> = ({ heading, subHeading, className = "" }) => {
  return (
    <header className={`${className} text-center mb-4 lg:mb-12`}>
      <h1 className="text-xl md:text-3xl font-bold mb-2">{heading}</h1>
      <p className="hidden md:block text-muted-foreground">{subHeading}</p>
    </header>
  );
};

export default Heading;

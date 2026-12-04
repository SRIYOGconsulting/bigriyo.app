interface HeadingProps {
  heading: string;
  subHeading: string;
}

const Heading: React.FC<HeadingProps> = ({ heading, subHeading }) => {
  return (
    <header className="text-center my-6 md:my-12">
      <h1 className="text-xl md:text-3xl font-bold">{heading}</h1>
      <p className="hidden md:block text-muted-foreground mt-2">{subHeading}</p>
    </header>
  );
};

export default Heading;

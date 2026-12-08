import ScrollReveal from "./ScrollReveal";

interface SectionProps {
  className?: string;
  children: React.ReactNode;
  id?: string;
  style?: React.CSSProperties;
  defaultPadding?: boolean;
  reveal?: boolean;
}

const Section: React.FC<SectionProps> = ({
  className = "",
  id,
  children,
  defaultPadding = true,
  reveal = true,
  style = {},
  ...props
}) => {
  return (
    <section
      className={`max_screen_width ${defaultPadding ? "py-12 md:py-16" : ""} ${className}`}
      id={id}
      style={style}
      {...props}
    >
      <ScrollReveal enabled={reveal}>{children}</ScrollReveal>
    </section>
  );
};

export default Section;

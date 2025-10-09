type PageHeaderProps = {
  title: string;
  subtitle: string;
};

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="bg-primary/10 py-12 md:py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl mx-auto text-lg text-muted-foreground">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

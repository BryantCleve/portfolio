import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section className="section fade-in">
      <h1 className="text-3xl font-semibold mb-4">Contact</h1>

      <p className="text-muted-foreground mb-4">
        Feel free to reach out if you'd like to work together or learn more about my projects.
      </p>

      <Button asChild>
        <a href="mailto:bryantcleve@gmail.com">Email Me</a>
      </Button>
    </section>
  );
}

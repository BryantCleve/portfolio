import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

export function ProjectCard({ title, description, link }: {
  title: string;
  description: string;
  link: string;
}) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      <Card className="hover:shadow-lg transition border rounded-xl">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          {description}
        </CardContent>
      </Card>
    </a>
  );
}

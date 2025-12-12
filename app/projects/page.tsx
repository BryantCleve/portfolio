import { ProjectCard } from "@/components/ui/project-card";

export default function Projects() {
  return (
    <section className="section fade-in">
      <h1 className="text-3xl font-semibold mb-6">Projects</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <ProjectCard 
          title="Full-Stack Parking System"
          description="Next.js, PostgreSQL, GraphQL, AWS microservices, Nginx, containerized backend."
          link="#"
        />

        <ProjectCard 
          title="NLP & Classical AI Suite"
          description="Models written from scratch, including LMs, NLP tools, and classic agents."
          link="#"
        />

        <ProjectCard 
          title="Robotics + 3D Printing Tools"
          description="5+ years designing and printing parts, hardware, soldering, and circuitry."
          link="#"
        />
      </div>
    </section>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "@radix-ui/react-icons";

export function Hero() {
  return (
    <section className="section fade-in text-center flex flex-col gap-6">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
        Hi, I'm <span className="text-primary">Bryant Oliver</span>
      </h1>

      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        A passionate software engineer building thoughtful, dependable, and user-focused digital experiences.
      </p>

      <div className="flex gap-4 justify-center mt-4">
        <Button asChild>
          <a href="/projects" className="flex items-center gap-2">
            View My Work <ArrowRightIcon />
          </a>
        </Button>
        <Button variant="outline" asChild>
          <a href="/about">About Me</a>
        </Button>
      </div>
    </section>
  );
}

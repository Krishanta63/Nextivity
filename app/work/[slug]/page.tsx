
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectDetail from "./ProjectDetail";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}

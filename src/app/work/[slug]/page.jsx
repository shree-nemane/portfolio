import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "../../../data/projects";
import ProjectEditorialView from "../../../components/ProjectEditorialView";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const title = project.title;
  const description =
    project.tagline ||
    project.description ||
    `${project.title} — Software project by Shree Nemane.`;

  return {
    title: title,
    description: description,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${title} | Shree Nemane`,
      description: description,
      url: `/work/${project.slug}`,
      images: project.image ? [{ url: project.image, alt: title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Shree Nemane`,
      description: description,
      images: project.image ? [project.image] : [],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isApp = project.type === "mobile" || project.type === "desktop";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isApp ? "SoftwareApplication" : "CreativeWork",
    name: project.title,
    headline: project.tagline || project.title,
    description: project.description,
    url: `https://shreenemane.pages.dev/work/${project.slug}`,
    ...(project.image ? { image: `https://shreenemane.pages.dev${project.image}` } : {}),
    author: {
      "@type": "Person",
      name: "Shree Nemane",
      url: "https://shreenemane.pages.dev",
    },
    ...(project.year ? { dateCreated: project.year } : {}),
    ...(project.category ? { genre: project.category } : {}),
    ...(isApp
      ? {
          applicationCategory: project.type === "mobile" ? "MobileApplication" : "DesktopApplication",
          operatingSystem: project.type === "mobile" ? "Android, iOS" : "Windows",
        }
      : {}),
  };

  // Render the Modular Editorial Storytelling Canvas with route-level structured data
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectEditorialView project={project} />
    </>
  );
}

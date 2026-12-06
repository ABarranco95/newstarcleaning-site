import type { MetadataRoute } from "next";
import { serviceAreas } from "@/lib/serviceAreas";
import { services } from "@/lib/services";
import { blogPosts } from "@/lib/blogPosts";
import { indexableServiceCityPaths } from "@/lib/serviceCityPages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://newstarcleaning.com";
  // No blanket lastModified: a build date is not a content-change date, and
  // unreliable lastmod teaches crawlers to ignore the field. Blog posts keep
  // their real publish dates below.

  const top: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/book-now`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/maid-service-fresno`,
      changeFrequency: "monthly",
      priority: 0.82,
    },
    {
      url: `${baseUrl}/apartment-cleaning-fresno`,
      changeFrequency: "monthly",
      priority: 0.82,
    },
    {
      url: `${baseUrl}/airbnb-cleaning-fresno`,
      changeFrequency: "monthly",
      priority: 0.78,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/services/post-construction-cleaning`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/commercial-cleaning`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/service-areas`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/our-work`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/checklist`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const cityPages: MetadataRoute.Sitemap = serviceAreas.map((area) => ({
    url: `${baseUrl}/cleaning-services-${area.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // All twenty-one city and Fresno neighborhood service pages backed by
  // dedicated local copy and FAQs in src/lib/serviceCityPages.ts.
  const cityServicePages: MetadataRoute.Sitemap = indexableServiceCityPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogIndexPosts: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [
    ...top,
    ...cityPages,
    ...servicePages,
    ...cityServicePages,
    ...blogIndexPosts,
  ];
}

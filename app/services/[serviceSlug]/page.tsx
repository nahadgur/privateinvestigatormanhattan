import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services, getServiceBySlug } from '@/data/services';
import { siteConfig } from '@/data/site';
import { ServiceDetailClient } from './ServiceDetailClient';

export function generateStaticParams() {
  return services.map(s => ({ serviceSlug: s.slug }));
}

export async function generateMetadata({ params: paramsPromise }: { params: Promise<{ serviceSlug: string }> }): Promise<Metadata> {
  const params = await paramsPromise;
  const service = getServiceBySlug(params.serviceSlug);
  if (!service) return { title: 'Service not found' };

  const title = `${service.title} in Manhattan | Find a PI`;
  const description = service.description;
  const url = `${siteConfig.url}/services/${service.slug}/`;
  const imageAlt = service.imageAlt || service.title;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      type: 'article',
      url,
      siteName: siteConfig.name,
      title,
      description,
      locale: 'en_US',
      images: [{ url: service.image, width: 1536, height: 1024, alt: imageAlt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [service.image] },
    robots: { index: true, follow: true },
  };
}

export default async function ServicePage({ params: paramsPromise }: { params: Promise<{ serviceSlug: string }> }) {
  const params = await paramsPromise;
  const service = getServiceBySlug(params.serviceSlug);
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

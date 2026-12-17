import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FORMS_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import business from '../../data/business';
import { createRateLimiter, handleFormPost } from '../../lib/forms/handler';
import { resendSender } from '../../lib/forms/resend';

export const prerender = false;

/** 5 requests per visitor address every 10 minutes is plenty for a real person. */
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const services = await getCollection('services');
  return handleFormPost({
    request,
    kind: 'book',
    send: resendSender(RESEND_API_KEY),
    to: FORMS_TO_EMAIL,
    serviceSlugs: services.map((s) => s.id),
    serviceTitles: Object.fromEntries(services.map((s) => [s.id, s.data.title])),
    business,
    allow: () => limiter(clientAddress),
  });
};

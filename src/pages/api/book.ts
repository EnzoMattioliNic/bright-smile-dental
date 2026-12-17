import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FORMS_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import business from '../../data/business';
import { handleFormPost } from '../../lib/forms/handler';
import { resendSender } from '../../lib/forms/resend';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const services = await getCollection('services');
  return handleFormPost({
    request,
    kind: 'book',
    send: resendSender(RESEND_API_KEY),
    to: FORMS_TO_EMAIL,
    serviceSlugs: services.map((s) => s.id),
    business,
  });
};

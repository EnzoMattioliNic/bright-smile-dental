import type { APIRoute } from 'astro';
import business from '../data/business';
import { robotsTxt } from '../lib/seo';

export const GET: APIRoute = () =>
  new Response(robotsTxt(business.isDemo, business.siteUrl), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });

import { cases } from '@/data/cases';

export default function sitemap() {
  return ['', ...cases.map(({ id }) => `/work/${id}`)].map((path) => ({
    url: `https://gailleamolong.vercel.app${path}`,
    changeFrequency: 'monthly',
    priority: path ? 0.6 : 1,
  }));
}

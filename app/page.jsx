import { parsePreview } from '../lib/clock.mjs';
import Clock from './clock';

export default async function Page({ searchParams }) {
  const { from, to } = await searchParams;
  return <Clock preview={parsePreview(from, to)} />;
}

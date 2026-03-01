import { redirect } from 'next/navigation';

export default async function AboutPage({ params }) {
  const { locale } = await params;
  redirect(`/${locale}#about`);
}

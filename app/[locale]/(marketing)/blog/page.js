import { redirect } from 'next/navigation';

export default async function BlogPage({ params }) {
  const { locale } = await params;
  redirect(`/${locale}#blog`);
}

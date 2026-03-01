import { redirect } from 'next/navigation';

export default async function FeaturesPage({ params }) {
  const { locale } = await params;
  redirect(`/${locale}#features`);
}

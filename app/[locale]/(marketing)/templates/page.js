import { redirect } from 'next/navigation';

export default async function TemplatesPage({ params }) {
  const { locale } = await params;
  redirect(`/${locale}#templates`);
}

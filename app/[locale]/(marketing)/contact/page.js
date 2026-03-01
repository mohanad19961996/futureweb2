import { redirect } from 'next/navigation';

export default async function ContactPage({ params }) {
  const { locale } = await params;
  redirect(`/${locale}#contact`);
}

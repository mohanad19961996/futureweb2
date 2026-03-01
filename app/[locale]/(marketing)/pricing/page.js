import { redirect } from 'next/navigation';

export default async function PricingPage({ params }) {
  const { locale } = await params;
  redirect(`/${locale}#pricing`);
}

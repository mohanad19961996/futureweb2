import { getDictionary } from '@/lib/i18n';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { IconGoogle, IconGithub } from '@/components/icons';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return { title: dict.auth.loginTitle };
}

export default async function LoginPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.auth;

  return (
    <section className="min-h-[80vh] flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href={`/${locale}`} className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white" style={{ background: 'var(--gradient-primary)' }}>
              F
            </div>
          </Link>
          <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>{t.loginTitle}</h1>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{t.loginSubtitle}</p>
        </div>

        <div className="card-elevated p-8">
          <form className="space-y-5">
            <Input label={t.email} type="email" placeholder="example@email.com" />
            <Input label={t.password} type="password" placeholder="••••••••" />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer" style={{ color: 'var(--color-text-secondary)' }}>
                <input type="checkbox" className="w-4 h-4 rounded" style={{ accentColor: 'var(--color-primary)' }} />
                {t.rememberMe}
              </label>
              <a href="#" className="font-medium" style={{ color: 'var(--color-primary)' }}>{t.forgotPassword}</a>
            </div>
            <Button type="submit" className="w-full">{t.loginButton}</Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 separator" />
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{t.orContinueWith}</span>
            <div className="flex-1 separator" />
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-3">
            <button
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
              style={{ border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
            >
              <IconGoogle className="w-4 h-4" />
              {t.google}
            </button>
            <button
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer"
              style={{ border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
            >
              <IconGithub className="w-4 h-4" />
              {t.github}
            </button>
          </div>
        </div>

        <p className="text-center text-sm mt-6" style={{ color: 'var(--color-text-secondary)' }}>
          {t.noAccount}{' '}
          <Link href={`/${locale}/register`} className="font-medium" style={{ color: 'var(--color-primary)' }}>
            {t.signUp}
          </Link>
        </p>
      </div>
    </section>
  );
}

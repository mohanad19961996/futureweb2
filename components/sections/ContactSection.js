import SectionHeader from '@/components/ui/SectionHeader';
import Input, { Textarea } from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getIcon } from '@/components/icons';

export default function ContactSection({ locale, dict }) {
  const t = dict.contact;
  return (
    <section id="contact" className="py-10 md:py-14 relative overflow-hidden section-bg-mesh">
      <div className="section-divider" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="reveal reveal-up">
          <SectionHeader title={t.title} subtitle={t.subtitle} />
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {t.info.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <ScrollReveal key={i} className={`reveal reveal-up stagger-${i + 1}`}>
              <div className="card-accent p-4 text-center group hover-line-reveal h-full">
                <div className="icon-box w-10 h-10 mx-auto mb-2"><Icon className="w-5 h-5 icon-wiggle" /></div>
                <h3 className="font-bold text-sm mb-0.5" style={{ color: 'var(--color-text)' }}>{item.title}</h3>
                <p className="text-xs font-medium" style={{ color: 'var(--color-primary)' }}>{item.value}</p>
              </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="reveal reveal-scale max-w-xl mx-auto">
          <div className="section-box relative py-6 px-6" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
            <h3 className="text-lg font-bold text-center mb-1" style={{ color: 'var(--color-text)' }}>
              {locale === 'ar' ? 'أرسل لنا رسالة' : 'Send us a message'}
            </h3>
            <p className="text-xs text-center mb-4" style={{ color: 'var(--color-text-muted)' }}>
              {locale === 'ar' ? 'سنرد عليك خلال 24 ساعة' : "We'll get back to you within 24 hours"}
            </p>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label={t.form.name} placeholder={t.form.namePlaceholder} />
                <Input label={t.form.email} type="email" placeholder={t.form.emailPlaceholder} />
              </div>
              <Input label={t.form.subject} placeholder={t.form.subjectPlaceholder} />
              <Textarea label={t.form.message} placeholder={t.form.messagePlaceholder} rows={4} />
              <Button type="submit" className="w-full">{t.form.send}</Button>
            </form>
          </div>
        </ScrollReveal>
      </div>
      <div className="section-divider mt-8" />
    </section>
  );
}

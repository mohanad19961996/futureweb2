import { getDictionary } from '@/lib/i18n';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { IconPlus, IconAnalytics, IconDomain, IconStore } from '@/components/icons';

export default async function DashboardPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.dashboard;

  const statCards = [
    { label: t.totalSites, value: '4', icon: IconDomain, change: '+2' },
    { label: t.totalVisits, value: '12,458', icon: IconAnalytics, change: '+18%' },
    { label: t.conversions, value: '3.2%', icon: IconStore, change: '+0.5%' },
    { label: t.currentPlan, value: t.proPlan, icon: IconDomain, badge: true },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome + Create */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>{t.overview}</h1>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{t.createSiteDesc}</p>
        </div>
        <Button size="md">
          <IconPlus className="w-4 h-4" />
          {t.createSite}
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} className="card-elevated p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{card.label}</span>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>{card.value}</div>
              {card.badge ? (
                <Badge variant="primary">{t.proPlan}</Badge>
              ) : (
                <span className="text-xs font-medium" style={{ color: 'var(--color-success)' }}>{card.change}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Recent Sites Table */}
      <div className="card-elevated overflow-hidden">
        <div className="p-5 flex items-center justify-between" style={{ borderBottom: '1px solid var(--color-border)' }}>
          <h2 className="font-semibold" style={{ color: 'var(--color-text)' }}>{t.recentSites}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
                <th className="text-start p-4 font-medium" style={{ color: 'var(--color-text-muted)' }}>{t.siteName}</th>
                <th className="text-start p-4 font-medium" style={{ color: 'var(--color-text-muted)' }}>{t.status}</th>
                <th className="text-start p-4 font-medium" style={{ color: 'var(--color-text-muted)' }}>{t.lastUpdated}</th>
                <th className="text-start p-4 font-medium" style={{ color: 'var(--color-text-muted)' }}>{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {t.sampleSites.map((site, i) => (
                <tr key={i} style={{ borderTop: i > 0 ? '1px solid var(--color-border)' : 'none' }}>
                  <td className="p-4 font-medium" style={{ color: 'var(--color-text)' }}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ background: 'var(--gradient-primary)' }}>
                        {site.name.charAt(0)}
                      </div>
                      {site.name}
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge variant={site.status === 'published' ? 'success' : 'warn'}>
                      {site.status === 'published' ? t.published : t.draft}
                    </Badge>
                  </td>
                  <td className="p-4" style={{ color: 'var(--color-text-muted)' }}>{site.updated}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer" style={{ backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text-secondary)' }}>
                        {t.edit}
                      </button>
                      <button className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer" style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                        {t.view}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty state hint (hidden when sites exist, shown as example) */}
      <div className="card-bordered p-8 text-center" style={{ borderStyle: 'dashed' }}>
        <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
          <IconPlus className="w-8 h-8" />
        </div>
        <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>{t.noSites}</p>
        <Button size="sm">
          <IconPlus className="w-4 h-4" />
          {t.createSite}
        </Button>
      </div>
    </div>
  );
}

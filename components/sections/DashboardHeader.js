import { IconSearch, IconBell, IconUser } from '@/components/icons';
import ThemePicker from '@/components/ui/ThemePicker';
import DarkModeToggle from '@/components/ui/DarkModeToggle';

export default function DashboardHeader({ locale, dict }) {
  const t = dict.dashboard;
  return (
    <header
      className="flex items-center justify-between px-4 md:px-8 h-16 shrink-0"
      style={{ backgroundColor: 'var(--color-bg-elevated)', borderBottom: '1px solid var(--color-border)' }}
    >
      {/* Search */}
      <div className="relative w-64 hidden sm:block">
        <IconSearch className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4" style={{ color: 'var(--color-text-muted)' }} />
        <input
          type="text"
          placeholder={t.search}
          className="w-full ps-10 pe-4 py-2 rounded-xl text-sm"
          style={{
            backgroundColor: 'var(--color-bg-secondary)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text)',
          }}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <DarkModeToggle />
        <ThemePicker dict={dict} />
        <button className="p-2 rounded-lg relative cursor-pointer" style={{ color: 'var(--color-text-secondary)' }}>
          <IconBell />
          <span className="absolute top-1.5 end-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-error)' }} />
        </button>
        <button
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl cursor-pointer"
          style={{ backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text)' }}
        >
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: 'var(--gradient-primary)' }}>
            U
          </div>
          <span className="text-sm font-medium hidden sm:block">{t.profile}</span>
        </button>
      </div>
    </header>
  );
}

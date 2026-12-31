import { Globe, RotateCcw, Settings } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Button } from './Button';

const DEFAULT_SETTINGS = {
  language: 'English',
  circularAlerts: true,
  procedureReminders: true,
  emailDigest: false,
  compactMode: false,
};

const LANGUAGES = ['English', 'Hindi', 'Tamil', 'Telugu', 'Marathi'];

export function SettingsView() {
  const [settings, setSettings] = useLocalStorage('circulara_settings', DEFAULT_SETTINGS);

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="max-w-3xl rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <Settings className="h-5 w-5 text-[#0B1F3A]" />
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A]">User Settings</h3>
            <p className="text-xs text-slate-500">
              Manage language preferences, notification controls, and display options.
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSettings(DEFAULT_SETTINGS)}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Defaults
        </Button>
      </div>

      <div className="mt-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 text-slate-500" />
            <div>
              <p className="text-sm font-medium text-[#0B1F3A]">Language Preference</p>
              <p className="text-xs text-slate-500">Preferred language for portal labels</p>
            </div>
          </div>
          <select
            aria-label="Language Preference"
            value={settings.language}
            onChange={(e) => setSettings((prev) => ({ ...prev, language: e.target.value }))}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-[#0B1F3A] focus:border-[#0B1F3A] focus:outline-none"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-4">
          {[
            {
              key: 'circularAlerts',
              title: 'New Circular Alerts',
              desc: 'Notify when new government circulars are published',
            },
            {
              key: 'procedureReminders',
              title: 'Saved Procedure Reminders',
              desc: 'Remind about pending or in-progress procedure steps',
            },
            {
              key: 'emailDigest',
              title: 'Weekly Email Digest',
              desc: 'Receive a weekly summary of department updates',
            },
            {
              key: 'compactMode',
              title: 'Compact List View',
              desc: 'Show denser rows in the circular archive',
            },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between gap-4 rounded-lg border border-slate-100 px-4 py-3 cursor-pointer hover:bg-slate-50"
            >
              <div>
                <p className="text-sm font-medium text-[#0B1F3A]">{item.title}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={Boolean(settings[item.key])}
                onChange={() => toggleSetting(item.key)}
                className="h-4 w-4 accent-[#0B1F3A]"
              />
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}

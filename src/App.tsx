import { lazy, Suspense, useEffect, useState } from 'react';
import { ShieldCheck, Menu, X, LockKeyhole } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { currentPage } from './routes';
import { NAV_ITEMS } from './components/icons';
import { badgeText } from './data/content';
import { Button } from './components/Controls';
import './layout.css';
const pages = {
  demo: lazy(() => import('./pages/LiveDemoPage')),
  overview: lazy(() => import('./pages/OverviewPage')),
  keyboard: lazy(() => import('./pages/KeyboardPage')),
  setup: lazy(() => import('./pages/SetupPage')),
  alerts: lazy(() => import('./pages/AlertsPage')),
  'safe-check': lazy(() => import('./pages/SafeCheckPage')),
  'guardian-card': lazy(() => import('./pages/GuardianPage')),
  federated: lazy(() => import('./pages/FederatedPage')),
  privacy: lazy(() => import('./pages/PrivacyPage')),
  'model-health': lazy(() => import('./pages/EvaluationPage')),
};
function Shell() {
  const { language, setLanguage } = useApp();
  const [page, setPage] = useState(currentPage),
    [menu, setMenu] = useState(false);
  useEffect(() => {
    function sync() {
      const next = currentPage();
      if (location.hash !== '#/' + next) history.replaceState(null, '', '#/' + next);
      setPage(next);
      setMenu(false);
      window.scrollTo(0, 0);
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  const meta = NAV_ITEMS.find((item) => item[0] === page)!;
  const Page = pages[page];
  const bn = language === 'bn';
  return (
    <div className="workspace">
      <a
        href="#content"
        className="skip"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('content')?.focus();
        }}
      >
        Skip to content
      </a>
      <aside className={'rail ' + (menu ? 'expanded' : '')}>
        <div className="brandrow">
          <a className="brand focus-ring" href="#/demo">
            <span>
              <ShieldCheck size={24} />
            </span>
            PranGuard
          </a>
          <Button
            className="mobile-menu"
            aria-expanded={menu}
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
        <nav aria-label="Project navigation">
          {NAV_ITEMS.map(([id, en, bengali, Icon], i) => (
            <div key={id}>
              {[0, 2, 7].includes(i) && (
                <p className="navgroup">
                  {i === 0
                    ? bn
                      ? 'প্রকল্প'
                      : 'Project'
                    : i === 2
                      ? bn
                        ? 'ফোন অ্যাপ'
                        : 'Phone app'
                      : bn
                        ? 'কীভাবে কাজ করে'
                        : 'How it works'}
                </p>
              )}
              <a
                onClick={() => setMenu(false)}
                className="navlink focus-ring"
                href={'#/' + id}
                aria-current={page === id ? 'page' : undefined}
              >
                <Icon size={17} />
                {bn ? bengali : en}
              </a>
            </div>
          ))}
        </nav>
        <div className="railfoot">
          <LockKeyhole size={16} /> On-device keyboard concept
        </div>
      </aside>
      <main id="content" tabIndex={-1}>
        <header>
          <div className="crumb">
            PranGuard <span>/</span> Round 1 prototype
          </div>
          <Button
            aria-label="Switch navigation language"
            onClick={() => setLanguage(bn ? 'en' : 'bn')}
          >
            {bn ? 'English' : 'বাংলা'}
          </Button>
        </header>
        <div className="page-heading">
          <h1>{bn ? meta[2] : meta[1]}</h1>
          <span className="scripted">
            <i />
            {badgeText}
          </span>
        </div>
        <Suspense fallback={<p>Opening screen…</p>}>
          <Page />
        </Suspense>
        <footer>
          PranGuard Round 1 prototype. All screens use scripted demo data; nothing you type is
          analysed, stored or sent.
        </footer>
      </main>
    </div>
  );
}
export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}

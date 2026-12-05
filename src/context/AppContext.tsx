import { createContext, useContext, useState, type ReactNode } from 'react';
import { defaultContacts } from '../data/content';
function useSession() {
  const [contacts, setContacts] = useState(defaultContacts);
  const [language, setLanguage] = useState<'en' | 'bn'>('en');
  const [setupStep, setSetupStep] = useState(0);
  const [agreed, setAgreed] = useState([false, false, false]);
  const [enabled, setEnabled] = useState(false);
  const [switched, setSwitched] = useState(false);
  const [paused, setPaused] = useState(false);
  const [alertTier, setAlertTier] = useState<1 | 2>(1);
  const [feedback, setFeedback] = useState('');
  return {
    contacts,
    setContacts,
    language,
    setLanguage,
    setupStep,
    setSetupStep,
    agreed,
    setAgreed,
    enabled,
    setEnabled,
    switched,
    setSwitched,
    paused,
    setPaused,
    alertTier,
    setAlertTier,
    feedback,
    setFeedback,
  };
}
const Context = createContext<ReturnType<typeof useSession> | null>(null);
export function AppProvider({ children }: { children: ReactNode }) {
  const session = useSession();
  return <Context.Provider value={session}>{children}</Context.Provider>;
}
export function useApp() {
  const session = useContext(Context);
  if (!session) throw new Error('Missing PranGuard session');
  return session;
}

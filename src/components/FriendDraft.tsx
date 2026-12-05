import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { templates } from '../data/content';
import { Button } from './Controls';
export function FriendDraft() {
  const { contacts } = useApp();
  const [selected, setSelected] = useState(contacts[0]?.id);
  const [draft, setDraft] = useState(templates[0]),
    [toast, setToast] = useState(false);
  return (
    <div className="stack">
      <label>
        Choose a demo contact
        <select
          value={selected}
          onChange={(e) => {
            setSelected(Number(e.target.value));
            setToast(false);
          }}
        >
          {contacts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.relation})
            </option>
          ))}
        </select>
      </label>
      <div className="actions">
        {['বাংলা', 'English'].map((label, i) => (
          <Button
            key={label}
            onClick={() => {
              setDraft(templates[i]);
              setToast(false);
            }}
          >
            {label}
          </Button>
        ))}
      </div>
      <label>
        Message preview
        <textarea
          rows={3}
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setToast(false);
          }}
        />
      </label>
      <Button className="primary" disabled={!draft.trim()} onClick={() => setToast(true)}>
        Open in Messages
      </Button>
      {toast && (
        <p className="notice" role="status">
          Prototype: no message is sent.
        </p>
      )}
    </div>
  );
}

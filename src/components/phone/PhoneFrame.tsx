import { BatteryFull, Signal, Wifi } from 'lucide-react';
import type { ReactNode } from 'react';
export function PhoneFrame({
  clock,
  children,
  label = 'Student’s phone',
}: {
  clock: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <figure className="device-group" role="group" aria-label={label}>
      <div className="device">
        <div className="statusbar">
          <strong>{clock}</strong>
          <span className="island" />
          <span>
            <Signal size={13} />
            <Wifi size={13} />
            <BatteryFull size={17} />
          </span>
        </div>
        <div className="device-body">{children}</div>
        <div className="home-line" />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

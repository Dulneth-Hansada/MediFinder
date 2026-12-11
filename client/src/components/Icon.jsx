import { ShieldCheck, MapPin, Search, Store, Users, Zap } from 'lucide-react';

const icons = { shield: ShieldCheck, pin: MapPin, search: Search, store: Store, users: Users, bolt: Zap };

export default function Icon({ name, className, ...rest }) {
  const Cmp = icons[name] ?? Search;
  return <Cmp className={className} aria-hidden="true" {...rest} />;
}

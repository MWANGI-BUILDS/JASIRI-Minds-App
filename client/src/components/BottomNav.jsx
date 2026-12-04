import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';

const items = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/explore', label: 'Explore', icon: 'compass' },
  { to: '/events', label: 'Events', icon: 'calendar' },
  { to: '/profile', label: 'Profile', icon: 'user' },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {items.map((i) => (
        <NavLink key={i.to} to={i.to} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <Icon name={i.icon} />
          <span>{i.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

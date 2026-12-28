import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
const links = [['Projects', '#project'], ['Experience', '#experience'], ['About', '#about'], ['Contact', '#contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="site-container nav" aria-label="Main navigation"><a className="wordmark" href="#home" onClick={() => setOpen(false)}>fahrezy<span>.</span></a><button type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button><ul id="main-nav" className={open ? 'nav-links is-open' : 'nav-links'}>{links.map(([label, href]) => <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>)}</ul></nav></header>;
}

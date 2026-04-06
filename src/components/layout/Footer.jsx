// src/components/layout/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-border py-8 mt-auto">
      <div className="container mx-auto px-4 text-center text-muted text-sm">
        <p>© {new Date().getFullYear()} Amazona. Built for learning.</p>
        <p className="mt-2">
          <span className="hover:text-gold cursor-pointer">Privacy</span>
          {' • '}
          <span className="hover:text-gold cursor-pointer">Terms</span>
          {' • '}
          <span className="hover:text-gold cursor-pointer">Contact</span>
        </p>
      </div>
    </footer>
  );
}
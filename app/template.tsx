// Soft page-load fade — pure CSS so first paint never depends on JS
// animation frames (see .page-fade in globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}

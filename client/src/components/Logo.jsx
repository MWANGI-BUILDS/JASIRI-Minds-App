export default function Logo({ size = 'md' }) {
  return (
    <span className={`logo logo-${size}`} aria-label="JASIRI Minds">
      <span className="logo-a">Jasiri</span>
      <span className="logo-b">Minds</span>
    </span>
  );
}

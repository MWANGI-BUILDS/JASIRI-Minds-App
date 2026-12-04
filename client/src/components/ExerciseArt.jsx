export default function ExerciseArt({ theme = 'teal' }) {
  return (
    <svg className={`art art-${theme}`} viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="160" height="110" className="art-bg" />
      <circle cx="118" cy="30" r="22" className="art-sun" />
      <path d="M0 78 Q20 62 40 78 T80 78 T120 78 T160 78 V110 H0Z" className="art-w1" />
      <path d="M0 92 Q20 78 40 92 T80 92 T120 92 T160 92 V110 H0Z" className="art-w2" />
    </svg>
  );
}

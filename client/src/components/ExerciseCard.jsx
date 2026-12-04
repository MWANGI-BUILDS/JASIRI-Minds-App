import { useNavigate } from 'react-router-dom';
import ExerciseArt from './ExerciseArt.jsx';
import Icon from './Icon.jsx';

export default function ExerciseCard({ exercise, onToggleFavourite }) {
  const navigate = useNavigate();
  return (
    <article className="ex-card">
      <button className="ex-open" onClick={() => navigate(`/breathe/${exercise.id}`)} aria-label={`Start ${exercise.title}`}>
        <div className="ex-art"><ExerciseArt theme={exercise.theme} /></div>
        <div className="ex-title">{exercise.title}</div>
        <div className="ex-meta">{exercise.durationMin} min · {exercise.category}</div>
      </button>
      <button
        className={`bookmark${exercise.favourite ? ' on' : ''}`}
        onClick={() => onToggleFavourite(exercise)}
        aria-pressed={exercise.favourite}
        aria-label={exercise.favourite ? 'Remove bookmark' : 'Bookmark exercise'}
      >
        <Icon name="bookmark" size={16} fill={exercise.favourite} />
      </button>
    </article>
  );
}

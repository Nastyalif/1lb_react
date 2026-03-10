import './SongCard.css';

interface SongCardProps {
  songName: string;
  durationSec: number;
  isHit: boolean;
  artists: string[];
}

function SongCard({ songName, durationSec, isHit, artists }: SongCardProps) {
  const formatDuration = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="song-card">
      <h3 className="song-card__title">{songName}</h3>
      <p className="song-card__duration">{formatDuration(durationSec)}</p>
      {isHit && <span className="song-card__hit">Хіт</span>}
      <p className="song-card__artists">{artists.join(', ')}</p>
    </div>
  );
}

export default SongCard;

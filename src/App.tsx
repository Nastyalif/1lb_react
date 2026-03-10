import SongCard from './components/SongCard'
import './App.css'

function App() {
  const testSong = {
    songName: 'Shape of You',
    durationSec: 234,
    isHit: true,
    artists: ['Ed Sheeran'],
  };

  const anotherSong = {
    songName: 'Blinding Lights',
    durationSec: 200,
    isHit: true,
    artists: ['The Weeknd'],
  };

  return (
    <div className="app">
      <h1>Пісні</h1>
      <div className="song-list">
        <SongCard {...testSong} />
        <SongCard {...anotherSong} />
      </div>
    </div>
  )
}

export default App

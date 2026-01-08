import './Welcome.css';
import superman from '../assets/superman.png';
import darkknight from '../assets/dark-knight.png';
import jurassicworld from '../assets/jurassic-world.png';
import missionimpossible from '../assets/mission-impossible.png';
import formula1 from '../assets/Formula1.png';
export default function Welcome() {
  return (
    <>
    <h1>Recommended Movies</h1>
  <div className="wrapper">
    <div className="card">
      <div className="poster">
        <img src={darkknight} alt="The Dark Knight" />
      </div>
    </div>
    <div className="card">
      <div className="poster">
        <img src={superman} alt="Superman" />
      </div>
    </div>
    <div className="card">
      <div className="poster">
        <img src={jurassicworld} alt="Jurassic World" />
      </div>
    </div>
    <div className="card">
      <div className="poster">
        <img src={missionimpossible} alt="Mission Impossible" />
      </div>
    </div>
    <div className="card">
      <div className="poster">
        <img src={formula1} alt="Formula1" />
      </div>
    </div>
  </div>
  </>
  )
}

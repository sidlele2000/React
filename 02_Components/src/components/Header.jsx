import './Header.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilm } from '@fortawesome/free-solid-svg-icons';

export default function Header(){
    return(
    <header className='myheader'>
        <div className='logo'><FontAwesomeIcon icon={faFilm}/> BookMyShow</div>
        <nav>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/">About</a></li>
                <li><a href="/">Services</a></li>
                <li><a href="/">Descrription</a></li>
                <li><a href="/">Contact Us</a></li>
            </ul>
        </nav>
    </header>
    )
} 
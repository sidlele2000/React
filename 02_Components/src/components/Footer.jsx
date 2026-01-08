import './Footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilm } from '@fortawesome/free-solid-svg-icons';
export default function Footer() {
  return (
<footer class="main-footer">
  <div class="footer-content">
    <div class="footer-logo">
      <FontAwesomeIcon icon={faFilm}/> BookMyShow
    </div>
    <div class="footer-copy">
      &copy; 2025 BookMyShow. All rights reserved.
    </div>
  </div>
</footer>
  )
}

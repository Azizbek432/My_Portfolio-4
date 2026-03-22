import './header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo-box">A</div>
        <div className="user-title">
          <h1>Azizbek Abdullayev</h1>
          <p>Future Full-Stack developer</p>
        </div>
        <div className="user-photo">
          <img src="/My_profile_image(2).jpg" alt="Profile" />
        </div>
      </div>
      <nav className="nav">
        <a href="#about" className="nav-link">Men haqimda</a>
        <a href="#skills" className="nav-link">Ko'nikmalar</a>
        <a href="#projects" className="nav-link">Loyihalar</a>
        <a href="#contact" className="nav-link">Aloqa</a>
</nav>
    </header>
  );
}
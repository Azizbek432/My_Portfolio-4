import "./footer.css"; 

export default function Footer() {
    return (
        <footer className="footer-container" id="footer">
            <p className="footer-title">©2026 Azizbek Abdullayev</p>
            <div className="footer-social-links">
                <a href="https://github.com/Azizbek432" target="_blank" rel="noreferrer">
                    <i className="fa-brands fa-github"></i>
                </a>
                <a href="https://t.me/Azizbek_Abdullayev09" target="_blank" rel="noreferrer">
                    <i className="fa-brands fa-telegram"></i>
                </a>
                <a href="https://www.instagram.com/_azizbek_future_programmer/" target="_blank" rel="noreferrer">
                    <i className="fa-brands fa-instagram"></i>
                </a>
            </div>
        </footer>
    );
}
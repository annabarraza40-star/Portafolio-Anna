const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="container footer-content">
                <p>&copy; {new Date().getFullYear()} Anna Portfolio. Todos los derechos reservados.</p>
                <div className="social-links">
                    <a href="#">LinkedIn</a>
                    <a href="#">Instagram</a>
                    <a href="#">Behance</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

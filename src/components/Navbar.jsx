import { useState, useEffect } from 'react';

const Navbar = ({ theme, toggleTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="main-header">
            <div className="container header-content">
                <a href="#" className="logo">ANNA KAREN MERAZ BARRAZA</a>

                {/* Mobile Menu Button - simple stick implementation or icon */}
                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{ display: 'none' }} // Hidden for now as strict css migration, but can be enabled for mobile
                >
                    Menu
                </button>

                <nav className={`main-nav ${isMenuOpen ? 'open' : ''}`}>
                    <ul>
                        <li><a href="#about" onClick={() => setIsMenuOpen(false)}>Sobre mí</a></li>
                        <li><a href="#experience" onClick={() => setIsMenuOpen(false)}>Experiencia</a></li>
                        <li><a href="#work" onClick={() => setIsMenuOpen(false)}>Portafolio</a></li>
                        <li>
                            <a
                                href="/CV ANNA MERAZ.pdf"
                                download="Anna_Karen_CV.pdf"
                                className="btn btn-primary small"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Descargar CV
                            </a>
                        </li>
                        <li>
                            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Dark Mode">
                                {theme === 'light' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="4"></circle>
                                        <path d="M12 2v2"></path>
                                        <path d="M12 20v2"></path>
                                        <path d="m4.93 4.93 1.41 1.41"></path>
                                        <path d="m17.66 17.66 1.41 1.41"></path>
                                        <path d="M2 12h2"></path>
                                        <path d="M20 12h2"></path>
                                        <path d="m6.34 17.66-1.41 1.41"></path>
                                        <path d="m19.07 4.93-1.41 1.41"></path>
                                    </svg>
                                )}
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;

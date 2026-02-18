import annaImg from '../assets/anna-new.jpg';

const Hero = () => {
    return (
        <section className="hero-section" id="about">
            <div className="container hero-container">
                <div className="hero-text">
                    <span className="greeting">Hola, soy Anna 👋</span>
                    <h1 className="hero-title">
                        Estrategia digital <br />
                        <span className="highlight">que conecta.</span>
                    </h1>
                    <p className="hero-description">
                        Licenciada en Marketing con experiencia en marketing digital, gestión de marcas y creación de
                        contenido para empresas de tecnología, salud y bienes raíces.
                        <br /><br />
                        Especializada en redes sociales, contenido visual y campañas digitales enfocadas en
                        posicionamiento de marca y generación de leads.
                    </p>
                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">Contáctame</a>
                        <a
                            href="/CV ANNA MERAZ.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                            download="Anna_Karen_CV.pdf"
                        >
                            Descargar CV
                        </a>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="image-wrapper">
                        <img src={annaImg} alt="Anna - Marketing Expert" className="profile-image" />
                        <div className="visual-accent-circle"></div>
                    </div>
                </div>
            </div>

            {/* Abstract Background Shapes */}
            <div className="bg-shape shape-1"></div>
            <div className="bg-shape shape-2"></div>
        </section>
    );
};

export default Hero;

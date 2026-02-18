const Experience = () => {
    return (
        <section id="experience" className="experience-section">
            <div className="container experience-container">
                <div className="experience-header">
                    <h2 className="section-title">Experiencia Laboral</h2>
                    <div className="company-block">
                        <h3 className="company-name">TECNOMTY</h3>
                        <p className="role-title">Encargada de Área de Marketing</p>
                        <span className="date-badge">Mayo 2025 – Actualidad</span>
                    </div>
                </div>
                <div className="experience-details">
                    <ul className="responsibility-list">
                        <li>Gestión y promoción de plataformas tecnológicas enfocadas en optimización de procesos.</li>
                        <li>Creación de contenido audiovisual explicativo para soluciones digitales.</li>
                        <li>Apoyo en posicionamiento comercial y branding de productos tecnológicos.</li>
                        <li>Manejo de herramientas de diseño, video y automatización de contenidos.</li>
                        <li>Creación de presentaciones comerciales para clientes institucionales.</li>
                        <li>Adaptación de mensajes según el sector y tipo de usuario.</li>
                        <li>Gestión de branding y contenido audiovisual adaptado a entornos gubernamentales y municipales.</li>
                    </ul>
                </div>

                {/* Second Job Experience */}
                <div className="company-block-wrapper">
                    <div className="company-block">
                        <h3 className="company-name">SANATORIO SAN JOSÉ</h3>
                        <p className="role-title">Auxiliar de Marketing</p>
                        <span className="date-badge">Septiembre 2024 – Mayo 2025</span>
                    </div>
                </div>
                <div className="experience-details">
                    <ul className="responsibility-list">
                        <li>Content manager para redes sociales internas.</li>
                        <li>Encargada de sesiones de fotos.</li>
                        <li>Community manager encargada de la información de eventos, promociones y servicios hospitalarios.</li>
                        <li>Organización de eventos como ruedas de prensa, ferias y pláticas.</li>
                        <li>Diseño de folletos, carteles, revistas, espectaculares, reels, posts, brochures y otros materiales promocionales.</li>
                        <li>Estudios de mercado.</li>
                        <li>Creación de páginas web.</li>
                        <li>Brand manager general.</li>
                    </ul>
                </div>

                {/* Third Job Experience */}
                <div className="company-block-wrapper">
                    <div className="company-block">
                        <h3 className="company-name">Nassar Bienes Raíces</h3>
                        <p className="role-title">Auxiliar de Marketing</p>
                        <span className="date-badge">Marzo 2023 – Septiembre 2024</span>
                    </div>
                </div>
                <div className="experience-details">
                    <ul className="responsibility-list">
                        <li>Publicación de contenido (posts, stories y reels) en redes sociales como Facebook, Instagram, TikTok y plataformas inmobiliarias.</li>
                        <li>Creación de contenido visual de alta calidad para propiedades, incluyendo fotografías y videos.</li>
                        <li>Diseño de publicaciones atractivas, anuncios y banners.</li>
                        <li>Medición de tasa de conversión, tráfico web y engagement en redes sociales.</li>
                        <li>Análisis de la efectividad de campañas pagadas.</li>
                        <li>Estudios de mercado.</li>
                        <li>Apoyo como asistente en ventas.</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Experience;

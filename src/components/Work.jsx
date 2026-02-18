import p1 from '../assets/project-1.jpg';
import p2 from '../assets/project-2.jpg';
import p3 from '../assets/project-3.jpg';
import p4 from '../assets/project-4.jpg';

import s1 from '../assets/sanjose-1.jpg';
import s2 from '../assets/sanjose-2.jpg';
import s3 from '../assets/sanjose-3.jpg';
import s4 from '../assets/sanjose-4.jpg';

import n1 from '../assets/nassar-1.jpg';
import n2 from '../assets/nassar-2.jpg';
import n3 from '../assets/nassar-3.jpg';
import n4 from '../assets/nassar-4.jpg';

const Work = () => {
    return (
        <section id="work" className="work-section">
            <div className="container work-container">
                <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>Trabajo Realizado</h2>

                {/* Project AMIC */}
                <ProjectSection
                    title="Proyecto AMIC: Asociación Mexicana de la Industria de la Construcción"
                    images={[p1, p2, p3, p4]}
                    videoUrl="https://www.youtube.com/embed/__mim6PaDug"
                />

                {/* Sanatorio San José */}
                <ProjectSection
                    title="Sanatorio San José: Contenido para redes sociales enfocado en comunicación hospitalaria."
                    images={[s1, s2, s3, s4]}
                    videoUrl="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D521429327678785&show_text=false&width=560&t=0"
                    isFacebook={true}
                    className="project-divider"
                />

                {/* Nassar Bienes Raíces */}
                <ProjectSection
                    title="Nassar Bienes Raíces: Contenido para redes sociales enfocado en promoción inmobiliaria."
                    images={[n1, n2, n3, n4]}
                    videoUrl="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F906027251832165&show_text=false&width=560&t=0"
                    isFacebook={true}
                    className="project-divider"
                />
            </div>
        </section>
    );
};

const ProjectSection = ({ title, images, videoUrl, isFacebook, className = "" }) => {
    return (
        <div className={className}>
            <p className="section-subtitle">{title}</p>
            <div className="work-grid">
                <div className="gallery-column">
                    <div className="gallery-grid">
                        {images.map((img, index) => (
                            <img key={index} src={img} alt={`Proyecto ${index + 1}`} className="gallery-img" />
                        ))}
                    </div>
                </div>
                <div className="video-column">
                    <div className="video-wrapper">
                        {isFacebook ? (
                            <iframe
                                src={videoUrl}
                                width="560"
                                height="314"
                                style={{ border: 'none', overflow: 'hidden' }}
                                scrolling="no"
                                frameBorder="0"
                                allowFullScreen={true}
                                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                                title="Video Facebook"
                            ></iframe>
                        ) : (
                            <iframe
                                width="100%"
                                height="100%"
                                src={videoUrl}
                                title="Video Youtube"
                                frameBorder="0"
                                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Work;

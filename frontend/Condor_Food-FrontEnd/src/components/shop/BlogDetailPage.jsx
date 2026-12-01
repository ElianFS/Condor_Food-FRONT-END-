import React from 'react';

/**
 * Vista de Detalle de Blog
 * Muestra el artículo completo correspondiente (Detalle Blog #1, Detalle Blog #2, etc.)
 */
export default function BlogDetailPage({ blog, onBack, onSelectOtherBlog, allBlogs = [] }) {
  if (!blog) {
    return (
      <div className="container py-5 text-center">
        <h3 className="text-light">Artículo no encontrado</h3>
        <button className="btn btn-condor-primary mt-3" onClick={onBack}>
          Volver al Blog
        </button>
      </div>
    );
  }

  const otherBlogs = allBlogs.filter(b => b.id !== blog.id);

  return (
    <div className="container py-4" data-testid="blog-detail-view">
      <div className="mb-4">
        <button className="btn btn-outline-secondary text-light btn-sm" onClick={onBack}>
          <i className="bi bi-arrow-left me-1"></i> Volver a todos los artículos
        </button>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <article className="condor-card p-4 p-md-5 shadow-lg">
            {/* Cabecera del artículo */}
            <div className="mb-4">
              <span className="badge bg-warning text-dark text-uppercase fw-bold mb-2">
                {blog.categoria}
              </span>
              <h1 className="text-light fw-bold display-6 mb-3">{blog.titulo}</h1>
              <div className="d-flex flex-wrap align-items-center gap-3 text-secondary small">
                <span><i className="bi bi-person me-1"></i> Por <strong>{blog.autor}</strong></span>
                <span><i className="bi bi-calendar3 me-1"></i> {blog.fecha}</span>
                <span><i className="bi bi-clock me-1"></i> Lectura de {blog.tiempoLectura}</span>
              </div>
            </div>

            {/* Imagen principal */}
            <div className="rounded overflow-hidden mb-4 shadow">
              <img
                src={blog.imagen}
                alt={blog.titulo}
                className="w-100 object-fit-cover"
                style={{ maxHeight: '420px' }}
              />
            </div>

            {/* Contenido en párrafos */}
            <div className="text-light leading-relaxed fs-6 mb-5">
              {blog.contenido && blog.contenido.map((paragraph, idx) => (
                <p key={idx} className="mb-3 text-secondary" style={{ lineHeight: '1.8' }}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Compartir o feedback */}
            <div className="d-flex justify-content-between align-items-center pt-4 border-top border-secondary">
              <span className="text-secondary small">¿Te gustó este artículo? ¡Compártelo!</span>
              <div className="d-flex gap-2">
                <button className="btn btn-outline-secondary btn-sm text-light"><i className="bi bi-facebook"></i></button>
                <button className="btn btn-outline-secondary btn-sm text-light"><i className="bi bi-twitter-x"></i></button>
                <button className="btn btn-outline-secondary btn-sm text-light"><i className="bi bi-whatsapp"></i></button>
              </div>
            </div>
          </article>

          {/* Otros artículos recomendados */}
          {otherBlogs.length > 0 && (
            <div className="mt-5">
              <h4 className="text-warning fw-bold mb-3">Otros artículos que te pueden interesar</h4>
              <div className="row g-3">
                {otherBlogs.map(item => (
                  <div className="col-12 col-md-6" key={item.id}>
                    <div
                      className="condor-card p-3 h-100 d-flex align-items-center gap-3 cursor-pointer"
                      onClick={() => onSelectOtherBlog(item.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <img
                        src={item.imagen}
                        alt={item.titulo}
                        className="rounded object-fit-cover"
                        style={{ width: '80px', height: '80px' }}
                      />
                      <div>
                        <span className="badge bg-secondary small mb-1">{item.categoria}</span>
                        <h6 className="text-light fw-bold mb-1 line-clamp-2">{item.titulo}</h6>
                        <small className="text-warning">Leer más →</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Gallery({ photos }) {
    return (
        <section className="slide-up">
            <h3>📸 Recuerdos</h3>
            <div className="gallery">
                {photos.map((img, i) => (
                    <img key={i} src={img} />
                ))}
            </div>
        </section>
    );
}

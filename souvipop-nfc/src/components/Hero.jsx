export default function Hero({ title, subtitle, date, image }) {
    return (
        <div
            className="fade-in"
            style={{
                height: "60vh",
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "flex-end",
                padding: 20
            }}
        >
            <div className="slide-up">
                <h1>{title}</h1>
                <p>{subtitle}</p>
                <small>📅 {date}</small>
            </div>
        </div>
    );
}

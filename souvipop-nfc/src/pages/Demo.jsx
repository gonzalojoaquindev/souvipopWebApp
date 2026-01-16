import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Demo() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/cristo-redentor");
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                textAlign: "center"
            }}
        >
            <h2>Acerca tu teléfono al Souvipop</h2>
            <p style={{ opacity: 0.7 }}>Simulando lectura NFC...</p>

            <div
                style={{
                    marginTop: 30,
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    border: "2px solid white",
                    animation: "pulse 1.5s infinite"
                }}
            />
        </div>
    );
}

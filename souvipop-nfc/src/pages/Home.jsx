/* import BucketList from "../components/BucketList.jsx";

export default function Home() {
    return (
        <div style={{ padding: 20 }}>
            <h1>Souvipop</h1>
            <p>Tap a figure. Relive the memory.</p>

            <BucketList />
        </div>
    );
} */


import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div style={{ padding: 40, textAlign: "center" }}>
            <h1>Souvipop</h1>
            <p>Tap a figure. Relive the memory.</p>

            <button
                onClick={() => navigate("/demo")}
                style={{
                    marginTop: 20,
                    padding: "14px 22px",
                    borderRadius: 14,
                    border: "none",
                    fontSize: 16,
                    cursor: "pointer"
                }}
            >
                📱 Tap a Souvipop (Demo)
            </button>
        </div>
    );
}

import { bucketList } from "../data/bucketList";

export default function BucketList() {
    return (
        <section>
            <h3>🌍 Bucket List</h3>
            <p style={{ opacity: 0.7 }}>
                Some Souvipops are not souvenirs.<br />
                They’re promises.
            </p>

            <div className="bucket-grid">
                {bucketList.map(item => (
                    <div
                        key={item.id}
                        className={`bucket-card ${item.unlocked ? "unlocked" : "locked"}`}
                    >
                        <div className="figure-placeholder">
                            {item.unlocked ? "🗿" : "🔒"}
                        </div>

                        <strong>{item.name}</strong>
                        <small>{item.collection}</small>
                    </div>
                ))}
            </div>
        </section>
    );
}

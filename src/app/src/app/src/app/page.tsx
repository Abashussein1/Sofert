const restaurants = [
  { name: "مطعم الذواقة", type: "وجبات سريعة", icon: "🍔" },
  { name: "بيتزا هاوس", type: "بيتزا ومعجنات", icon: "🍕" },
  { name: "مطعم الشيف", type: "مشويات", icon: "🍗" },
  { name: "كافيه تايم", type: "مشروبات وحلويات", icon: "☕" },
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="container" style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <h2 style={{ color: "#2585ff" }}>🍽 سُفرتي</h2>
          <a href="/admin">لوحة الإدارة</a>
        </div>
      </header>

      <section className="container" style={{ padding: "65px 0" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "15px" }}>
          اكتشف أفضل المطاعم في الكوت
        </h1>

        <p style={{ color: "#9ba9bd", marginBottom: "25px" }}>
          اطلب وجبتك المفضلة بسهولة من خلال منصة سُفرتي.
        </p>

        <input
          placeholder="ابحث عن مطعم أو وجبة..."
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "12px",
            border: "1px solid #243149",
            background: "#111a2b",
            color: "white",
            fontFamily: "inherit",
            marginBottom: "35px"
          }}
        />

        <h2 style={{ marginBottom: "20px" }}>المطاعم</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px"
        }}>
          {restaurants.map((restaurant) => (
            <div className="card" key={restaurant.name}>
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>
                {restaurant.icon}
              </div>
              <h3>{restaurant.name}</h3>
              <p style={{ color: "#9ba9bd", marginTop: "8px" }}>
                {restaurant.type}
              </p>
              <p style={{ color: "#2585ff", marginTop: "15px" }}>
                قريباً
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

const sections = [
  { icon: "🍽️", title: "إدارة المطاعم", desc: "إضافة وتعديل المطاعم" },
  { icon: "🍔", title: "إدارة الوجبات", desc: "إدارة الأطعمة والأسعار" },
  { icon: "📦", title: "الطلبات", desc: "متابعة طلبات الزبائن" },
  { icon: "📅", title: "الحجوزات", desc: "إدارة حجوزات المطاعم" },
  { icon: "👥", title: "الزبائن", desc: "عرض بيانات الزبائن" },
  { icon: "📊", title: "التقارير", desc: "إحصائيات المنصة" },
];

export default function AdminPage() {
  return (
    <main className="container" style={{ padding: "40px 0" }}>
      <a href="/" style={{ color: "#2585ff" }}>← العودة للموقع</a>

      <h1 style={{ margin: "25px 0 10px" }}>
        لوحة إدارة سُفرتي
      </h1>

      <p style={{ color: "#9ba9bd", marginBottom: "30px" }}>
        إدارة المطاعم والطلبات والحجوزات من مكان واحد
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "18px"
      }}>
        {sections.map((section) => (
          <div className="card" key={section.title}>
            <div style={{ fontSize: "32px" }}>{section.icon}</div>
            <h3 style={{ margin: "12px 0" }}>{section.title}</h3>
            <p style={{ color: "#9ba9bd" }}>{section.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

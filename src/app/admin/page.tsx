
import LogoutButton from "./logout-button";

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
      <header className="header">
        <div>
          <h1>لوحة إدارة سُفرتي</h1>
          <p style={{ color: "#9ba9bd" }}>
            إدارة المطاعم والطلبات والحجوزات
          </p>
        </div>
        <LogoutButton />
      </header>

      <div className="grid">
        {sections.map((section) => (
          <div className="card" key={section.title}>
            <div style={{ fontSize: 32 }}>{section.icon}</div>
            <h3>{section.title}</h3>
            <p>{section.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

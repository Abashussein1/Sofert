
import LogoutButton from "./logout-button";

const sections = [
  {
    title: "إدارة المطاعم",
    description: "إضافة المطاعم وتعديل بياناتها وإدارتها",
    icon: "🍽️",
  },
  {
    title: "إدارة الوجبات",
    description: "إضافة المنتجات والأسعار والصور",
    icon: "🍔",
  },
  {
    title: "إدارة الطلبات",
    description: "متابعة طلبات الزبائن وحالاتها",
    icon: "📦",
  },
  {
    title: "إدارة الحجوزات",
    description: "متابعة حجوزات المطاعم",
    icon: "📅",
  },
  {
    title: "إدارة الزبائن",
    description: "عرض حسابات الزبائن",
    icon: "👥",
  },
  {
    title: "التقارير والإحصائيات",
    description: "متابعة أداء المنصة",
    icon: "📊",
  },
];

export default function AdminPage() {
  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>لوحة إدارة سُفرتي</h1>
          <p>مرحباً بك في لوحة الإدارة المركزية</p>
        </div>

        <LogoutButton />
      </header>

      <section className="grid">
        {sections.map((section) => (
          <div className="card" key={section.title}>
            <h2>
              {section.icon} {section.title}
            </h2>
            <p>{section.description}</p>
          </div>
        ))}
      </section>

      <footer style={{ marginTop: 40, color: "#9ba9bd" }}>
        © 2026 سُفرتي - منصة المطاعم والطلبات
      </footer>
    </main>
  );
}

import "./globals.css";
export const metadata = {
  title: "异环档案 | 海特洛市情报站",
  description: "异环国服版本前瞻、角色图鉴与养成材料清单",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

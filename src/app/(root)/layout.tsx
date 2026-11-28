import Header from "../components/ui/header/page";
import Footer from "../components/ui/footer";
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />

      <main>{children}</main>
      <Footer />
    </>
  );
}

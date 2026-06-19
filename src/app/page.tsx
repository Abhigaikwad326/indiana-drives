import Image from "next/image";
import Header from "./components/ui/header/page";
import Hero from "./components/ui/hero/page";
import Footer from "./components/ui/footer";
export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ritual from "@/components/Ritual";
import Paywall from "@/components/Paywall";
import Changes from "@/components/Changes";
import Agents from "@/components/Agents";
import Proof from "@/components/Proof";
import Money from "@/components/Money";
import Faq from "@/components/Faq";
import Docs from "@/components/Docs";
import Final from "@/components/Final";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Ritual />
        <Paywall />
        <Changes />
        <Agents />
        <Proof />
        <Money />
        <Faq />
        <Docs />
        <Final />
      </main>
      <Footer />
    </>
  );
}

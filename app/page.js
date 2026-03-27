import Header from "../Header";
import Hero from "../Hero";
import HowItWorks from "../HowItWorks";
import Solutions from "../Solutions";
import DashboardPreview from "../DashboardPreview";
import Benefits from "../Benefits";
import Pricing from "../Pricing";
import ConsultationForm from "../ConsultationForm";
import Footer from "../Footer";

export default function HomePage() {
  return (
    <main className="antialiased">
      <Header />
      <Hero />
      <HowItWorks />
      <Solutions />
      <DashboardPreview />
      <Benefits />
      <Pricing />
      <ConsultationForm />
      <Footer />
    </main>
  );
}
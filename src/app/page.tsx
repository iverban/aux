import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Users,
  BarChart3,
  Shield,
  MapPin,
  Clock,
} from "lucide-react";
import { createClient } from "../../supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      <Hero />

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">
              Complete Due Diligence Solution
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to confidently purchase property in the
              Dominican Republic, organized in one centralized dashboard.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <MapPin className="w-6 h-6" />,
                title: "Property Tracking",
                description:
                  "Visual property cards with status indicators and filtering to track multiple properties through your pipeline",
              },
              {
                icon: <CheckCircle2 className="w-6 h-6" />,
                title: "Interactive Checklists",
                description:
                  "Organized legal, financial, and technical tasks with progress bars to ensure nothing is missed",
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: "Document Management",
                description:
                  "Drag-and-drop uploads with smart categorization and preview capabilities linked to due diligence tasks",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Professional Network",
                description:
                  "Connect with trusted lawyers, inspectors, and agents with contact information and role designations",
              },
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Financial Overview",
                description:
                  "Track expenses and get financial summaries to stay within budget throughout the process",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Secure & Compliant",
                description:
                  "Bank-grade security with Dominican Republic legal compliance built into every workflow",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border"
              >
                <div className="text-emerald-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-emerald-100">Properties Processed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-emerald-100">Successful Closings</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">30 Days</div>
              <div className="text-emerald-100">Average Process Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our streamlined process guides you through every step of Dominican
              Republic property due diligence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Add Your Properties",
                description:
                  "Upload property details and documents to create organized property cards with visual status tracking.",
              },
              {
                step: "2",
                title: "Complete Due Diligence",
                description:
                  "Work through categorized checklists covering legal, financial, and technical requirements with professional guidance.",
              },
              {
                step: "3",
                title: "Close with Confidence",
                description:
                  "Review your complete due diligence package and proceed to closing with all documentation organized and verified.",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Due Diligence?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join property buyers who trust Auxiliar.io to guide them through the
            Dominican Republic real estate process.
          </p>
          <a
            href="/dashboard"
            className="inline-flex items-center px-8 py-4 text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors text-lg font-medium"
          >
            Start Your Dashboard
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { Link, useNavigate, useParams } from "react-router-dom";
import type { HospitalCatalog, InquiryPrefill } from "../types/hospital";
import { ArrowRightIcon, CalendarIcon, PhoneIcon } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";

interface SpecialityDetailPageProps {
  catalog: HospitalCatalog;
  onPrefillBooking: (prefill: InquiryPrefill) => void;
}

export function SpecialityDetailPage({
  catalog,
  onPrefillBooking
}: SpecialityDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const spec =
    catalog.specialities.find((s) => s.slug === slug) || catalog.specialities[0];
  const mappedDoctors = catalog.doctors.filter((d) => spec.doctorIds.includes(d.id));

  return (
    <>
      <PageHeader
        eyebrow="Clinical Speciality"
        title={spec.name}
        subtitle={spec.summary}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Specialities", to: "/specialities" },
          { label: spec.name }
        ]}
        rightSlot={
          <button
            type="button"
            onClick={() => {
              onPrefillBooking({
                subject: `${spec.name} Specialist Consultation`,
                visitType: "OPD Consultation",
                department: spec.name,
                doctorName: mappedDoctors[0]?.name || ""
              });
              navigate("/make-appointment");
            }}
            className="inline-flex items-center gap-2 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-5 py-3.5 min-h-[46px] squash-press"
          >
            <CalendarIcon className="w-4 h-4" />
            <span>Book {spec.name}</span>
          </button>
        }
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Department Overview + Specialists */}
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-sage-wash border border-sage-border p-4 editorial-frame">
              <img
                src={spec.image}
                alt={spec.name}
                className="w-full max-h-[380px] object-cover border border-sage-border bg-paper"
              />
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                About {spec.name} at Rane Hospital
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slateink leading-relaxed">
                {spec.details.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Department Specialists */}
            <div className="space-y-5 pt-6 border-t border-sage-border">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Consultants in {spec.name}
                </h2>
                <span className="font-mono text-xs text-botanical">
                  {mappedDoctors.length} {mappedDoctors.length === 1 ? "Specialist" : "Specialists"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {mappedDoctors.map((doc) => (
                  <article
                    key={doc.id}
                    className="bg-sage-wash border border-sage-border p-4 flex items-center gap-4"
                  >
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      className="w-20 h-20 object-cover object-top border border-sage-border bg-paper shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <h3 className="font-serif text-base font-semibold text-ink truncate">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-slateink line-clamp-2">{doc.qualification}</p>
                      <button
                        type="button"
                        onClick={() => {
                          onPrefillBooking({
                            subject: `Consultation with ${doc.name} (${spec.name})`,
                            visitType: "OPD Consultation",
                            department: spec.name,
                            doctorName: doc.name
                          });
                          navigate("/make-appointment");
                        }}
                        className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-botanical hover:underline"
                      >
                        <span>Book with Doctor &rarr;</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Emergency Callout + All 19 Specialities Switcher */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-pine text-paper border border-pine p-6 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout">
                Direct Reception &amp; 24×7 Support
              </p>
              <h3 className="font-serif text-xl font-semibold">Speak with Our Department Desk</h3>
              <p className="text-xs text-sage-mist leading-relaxed">
                Need help confirming OPD timings for {spec.name} or planning an evaluation?
              </p>
              <a
                href={catalog.contacts.phones.appointmentTel}
                className="w-full bg-sprout text-pine font-semibold text-xs py-3 min-h-[42px] inline-flex items-center justify-center gap-2 hover:bg-paper transition-colors"
              >
                <PhoneIcon className="w-4 h-4" />
                <span>Call {catalog.contacts.phones.appointment}</span>
              </a>
            </div>

            <div className="bg-sage-wash border border-sage-border p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                All 19 Specialities
              </h3>
              <ul className="divide-y divide-sage-border/70 text-xs">
                {catalog.specialities.map((item) => {
                  const active = item.slug === spec.slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        to={`/specialities/${item.slug}`}
                        className={`flex items-center justify-between py-2.5 px-2 transition-colors ${
                          active
                            ? "bg-botanical text-paper font-semibold"
                            : "text-ink hover:bg-paper"
                        }`}
                      >
                        <span className="truncate pr-2">{item.name}</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

import { type CSSProperties, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { DoctorItem, HospitalCatalog, InquiryPrefill } from "../types/hospital";
import { CalendarIcon, CloseIcon, SearchIcon } from "../components/Icons";
import { PageHeader } from "../components/PageHeader";
import { useInView } from "../hooks/useInView";

interface DoctorsPageProps {
  catalog: HospitalCatalog;
  coreTeamOnly?: boolean;
  onPrefillBooking: (prefill: InquiryPrefill) => void;
}

export function DoctorsPage({
  catalog,
  coreTeamOnly = false,
  onPrefillBooking
}: DoctorsPageProps) {
  const navigate = useNavigate();
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorItem | null>(null);
  const { ref: gridRef, inView } = useInView(0.05);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(catalog.doctors.map((d) => d.department))).sort();
    return ["All", ...unique];
  }, [catalog.doctors]);

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.doctors.filter((doc) => {
      if (coreTeamOnly && !doc.isCoreTeam) return false;
      if (selectedDept !== "All" && doc.department !== selectedDept) return false;
      if (q) {
        return (
          doc.name.toLowerCase().includes(q) ||
          doc.qualification.toLowerCase().includes(q) ||
          doc.department.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [catalog.doctors, coreTeamOnly, selectedDept, searchQuery]);

  function bookDoctor(doc: DoctorItem) {
    onPrefillBooking({
      subject: `OPD Consultation with ${doc.name}`,
      visitType: "OPD Consultation",
      department: doc.department,
      doctorName: doc.name
    });
    navigate("/make-appointment");
  }

  return (
    <>
      <PageHeader
        eyebrow={coreTeamOnly ? "Senior Medical Leadership" : "Medical Panel & Specialists"}
        title={coreTeamOnly ? "Core Leadership Team" : "Our Doctors & Specialists"}
        subtitle={
          coreTeamOnly
            ? "Meet the Core Medical Team leading clinical excellence, interventional cardiology, diabetology, ophthalmology, and dermatology at Rane Hospital."
            : `Browse all ${catalog.doctors.length} qualified physicians, interventional cardiologists, and super-specialists across 18 clinical departments.`
        }
        breadcrumbs={
          coreTeamOnly
            ? [
                { label: "Home", to: "/" },
                { label: "Doctors", to: "/doctors" },
                { label: "Core Team" }
              ]
            : [{ label: "Home", to: "/" }, { label: "Our Doctors" }]
        }
        rightSlot={
          <div className="flex flex-wrap gap-2">
            <Link
              to="/doctors"
              className={`px-4 py-2.5 text-xs font-semibold border min-h-[42px] inline-flex items-center ${
                !coreTeamOnly
                  ? "bg-botanical text-paper border-botanical"
                  : "bg-paper text-ink border-sage-border hover:border-botanical"
              }`}
            >
              All Doctors ({catalog.doctors.length})
            </Link>
            <Link
              to="/core-team"
              className={`px-4 py-2.5 text-xs font-semibold border min-h-[42px] inline-flex items-center ${
                coreTeamOnly
                  ? "bg-botanical text-paper border-botanical"
                  : "bg-paper text-ink border-sage-border hover:border-botanical"
              }`}
            >
              Core Team
            </Link>
          </div>
        }
      />

      <section className="bg-paper border-b border-sage-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          {/* Instant Filter Controls (Doherty Threshold <16ms) */}
          {!coreTeamOnly && (
            <div className="bg-sage-wash border border-sage-border p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <SearchIcon className="w-4 h-4 text-slateink absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search doctor name, degree, or department..."
                    aria-label="Search doctors"
                    className="w-full bg-paper border border-sage-border pl-10 pr-4 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt min-h-[44px]"
                  />
                </div>
                <p className="font-mono text-xs text-slateink">
                  Showing <strong className="text-ink">{filteredDoctors.length}</strong> specialists
                </p>
              </div>

              <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 pb-1 sm:pb-0">
                {departments.map((dept) => {
                  const active = selectedDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDept(dept)}
                      className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium border transition-colors squash-press ${
                        active
                          ? "bg-botanical text-paper border-botanical"
                          : "bg-paper text-ink border-sage-border hover:border-botanical"
                      }`}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Doctors Grid */}
          {filteredDoctors.length === 0 ? (
            <div className="bg-sage-wash border border-sage-border p-10 text-center space-y-3">
              <p className="font-serif text-xl text-ink">No matching specialists found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDept("All");
                  setSearchQuery("");
                }}
                className="bg-botanical text-paper text-xs font-semibold px-4 py-2.5"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5"
            >
              {filteredDoctors.map((doc, idx) => (
                <article
                  key={doc.id}
                  className={`stagger-item bg-sage-wash border border-sage-border flex flex-col justify-between editorial-frame overflow-hidden ${
                    inView ? "is-visible" : ""
                  }`}
                  style={{ "--stagger-idx": Math.min(idx, 8) } as CSSProperties}
                >
                  <div>
                    <div className="aspect-[4/3] bg-paper border-b border-sage-border overflow-hidden relative">
                      <img
                        src={doc.photo}
                        alt={doc.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                      {doc.isCoreTeam && (
                        <span className="absolute top-2.5 left-2.5 font-mono text-[9px] uppercase tracking-wider bg-pine text-sprout px-2 py-0.5 border border-botanical">
                          Core Team
                        </span>
                      )}
                    </div>

                    <div className="p-3 sm:p-4 space-y-1.5">
                      <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-botanical font-semibold block truncate">
                        {doc.department}
                      </span>
                      <h2 className="font-serif text-sm sm:text-lg font-semibold text-ink leading-tight">
                        {doc.name}
                      </h2>
                      <p className="text-[11px] sm:text-xs text-slateink line-clamp-2">{doc.qualification}</p>
                    </div>
                  </div>

                  <div className="px-3 pb-3 sm:px-4 sm:pb-4 pt-2 border-t border-sage-border/70 grid grid-cols-2 gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDoctor(doc)}
                      className="bg-paper hover:bg-sage-mist border border-sage-border text-ink text-xs font-medium py-2.5 min-h-[40px] squash-press"
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => bookDoctor(doc)}
                      className="bg-botanical hover:bg-pine text-paper text-xs font-semibold py-2.5 min-h-[40px] inline-flex items-center justify-center gap-1 squash-press"
                    >
                      <CalendarIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>Book</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Doctor Biography Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedDoctor.name}
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="bg-paper border-2 border-pine max-w-2xl w-full p-5 sm:p-7 space-y-5 editorial-frame"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-sage-border pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-botanical font-semibold">
                  {selectedDoctor.department}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-ink mt-1">
                  {selectedDoctor.name}
                </h2>
                <p className="text-xs text-slateink mt-0.5">{selectedDoctor.qualification}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                aria-label="Close doctor profile"
                className="w-11 h-11 inline-flex items-center justify-center border border-sage-border bg-sage-wash text-ink hover:border-botanical shrink-0"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              <div className="sm:col-span-5 bg-sage-wash border border-sage-border overflow-hidden aspect-[4/3]">
                <img
                  src={selectedDoctor.photo}
                  alt={selectedDoctor.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <p className="text-sm text-ink leading-relaxed">{selectedDoctor.bio}</p>
                <button
                  type="button"
                  onClick={() => {
                    const doc = selectedDoctor;
                    setSelectedDoctor(null);
                    bookDoctor(doc);
                  }}
                  className="w-full bg-botanical hover:bg-pine text-paper text-xs font-semibold py-3.5 min-h-[44px] inline-flex items-center justify-center gap-2 squash-press"
                >
                  <CalendarIcon className="w-4 h-4" />
                  <span>Request Appointment with {selectedDoctor.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

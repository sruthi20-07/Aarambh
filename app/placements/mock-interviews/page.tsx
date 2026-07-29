import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getMockInterviews } from "@/app/actions/placements";
import { AppLayout } from "@/components/layout/AppLayout";
import { PlacementSubNav } from "@/components/placements/PlacementSubNav";
import { MockInterviewSchedulerModal } from "@/components/placements/MockInterviewSchedulerModal";
import { Video, Calendar, ExternalLink, CheckCircle2, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mock Interview Scheduler | Aarambh - SVECW",
  description: "Book peer and senior mock interview practice sessions for DSA, DBMS, and System Design.",
};

export default async function MockInterviewsPage() {
  const data = await getMockInterviews();

  if (!data.user) {
    redirect("/login");
  }

  return (
    <AppLayout profile={data.profile}>
      <PlacementSubNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner */}
        <div className="relative rounded-3xl bg-[#991b1b] text-white p-6 sm:p-8 overflow-hidden shadow-xl border border-rose-900/30 space-y-3">
          <div className="relative z-10 space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Video className="w-3.5 h-3.5" />
              SVECW Peer & Mentor Interview Practice
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
              Mock Interview Scheduler & Practice
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
              Schedule 1-on-1 live technical coding, DBMS SQL, and behavioral mock interviews with senior Vishnuites before your actual campus drives.
            </p>
          </div>
        </div>

        {/* Action Header */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-stone-900 font-serif">
              Scheduled Practice Sessions ({data.bookings.length})
            </h2>
            <p className="text-xs text-stone-500 font-medium">
              Upcoming 1-on-1 interview practice slots
            </p>
          </div>

          <MockInterviewSchedulerModal onSuccess={async () => {}} />
        </div>

        {/* Bookings Grid */}
        <div className="space-y-4">
          {data.bookings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.bookings.map((session) => (
                <div
                  key={session.id}
                  className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold font-mono uppercase px-3 py-1 rounded-full bg-rose-50 text-[#991b1b] border border-rose-200">
                        {session.topic}
                      </span>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {session.status}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-stone-900 font-serif leading-snug">
                      Candidate: {session.student_name}
                    </h3>

                    <div className="text-xs text-stone-600 flex items-center gap-2 font-medium">
                      <Calendar className="w-4 h-4 text-stone-400" />
                      <span>
                        Date: {new Date(session.scheduled_at).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs text-stone-400 font-mono">Google Meet Ready</span>

                    {session.meeting_url && (
                      <a
                        href={session.meeting_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Join Call</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center bg-white rounded-3xl border border-dashed border-stone-300">
              <p className="text-sm font-bold text-stone-600">No mock interview sessions scheduled yet.</p>
            </div>
          )}
        </div>
      </main>
    </AppLayout>
  );
}

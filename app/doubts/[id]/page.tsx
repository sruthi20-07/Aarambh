import { Metadata } from "next";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { getDoubtDetail } from "@/app/actions/doubts";
import { AppLayout } from "@/components/layout/AppLayout";
import { AnswerList } from "@/components/doubts/AnswerList";
import { PostAnswerForm } from "@/components/doubts/PostAnswerForm";
import { ArrowLeft, User, UserX, Calendar } from "lucide-react";

export const dynamic = "force-dynamic";

interface DoubtDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: DoubtDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await getDoubtDetail(id);
  return {
    title: data.doubt ? `${data.doubt.title} | Aarambh Doubts` : "Doubt Discussion | Aarambh",
    description: data.doubt?.description || "Peer doubt discussion on Aarambh SVECW portal.",
  };
}

export default async function DoubtDetailPage({ params }: DoubtDetailPageProps) {
  const { id } = await params;
  const data = await getDoubtDetail(id);

  if (!data.user) {
    redirect("/login");
  }

  if (!data.doubt) {
    notFound();
  }

  const doubt = data.doubt;
  const profile = data.profile;

  const formattedDate = new Date(doubt.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <AppLayout profile={profile}>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Back Link */}
        <Link
          href="/doubts"
          className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-[#991b1b] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Doubt Board</span>
        </Link>

        {/* Question Detail Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xl space-y-5">
          {/* Badges & Meta */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-extrabold tracking-wider text-orange-900 uppercase px-3 py-1 rounded-xl bg-orange-100 border border-orange-200 font-mono">
                {doubt.subject?.code || doubt.subject?.name || "DEPT"}
              </span>

              {doubt.is_anonymous ? (
                <span className="text-xs font-medium text-stone-600 bg-stone-100 px-2.5 py-1 rounded-xl inline-flex items-center gap-1 border border-stone-200">
                  <UserX className="w-3.5 h-3.5 text-stone-400" /> Anonymous Asker
                </span>
              ) : (
                <span className="text-xs font-semibold text-stone-700 inline-flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-stone-400" /> {doubt.asker_name}
                </span>
              )}
            </div>

            <span className="text-xs text-stone-400 font-medium flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {formattedDate}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-900 font-serif leading-snug">
            {doubt.title}
          </h1>

          {/* Description */}
          {doubt.description && (
            <div className="text-sm text-stone-700 leading-relaxed font-medium bg-[#faf6ef] p-4 sm:p-5 rounded-2xl border border-stone-200/70 whitespace-pre-wrap">
              {doubt.description}
            </div>
          )}
        </div>

        {/* Answers List */}
        <AnswerList answers={data.answers} />

        {/* Post Answer Box */}
        <PostAnswerForm doubtId={doubt.id} onAnswerSubmitted={async () => {}} />
      </main>
    </AppLayout>
  );
}

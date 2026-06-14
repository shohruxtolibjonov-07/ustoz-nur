import Link from "next/link";
import type { Course, Teacher, Result, Review } from "@/lib/data";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/kurslar/${course.slug}`}
      className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
    >
      <div className="mb-3.5 grid h-24 place-items-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 text-4xl">
        {course.icon}
      </div>
      <span className="text-[13px] font-semibold text-primary">
        {course.subject}
      </span>
      <h3 className="mt-1 text-lg font-bold">{course.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted">{course.short}</p>
      <div className="mt-3 flex gap-4 text-[13.5px] font-semibold text-muted">
        <span>⏱ {course.duration}</span>
        <span>👥 {course.groupSize.split(" ")[0]}</span>
      </div>
      <span className="mt-4 text-sm font-bold text-primary group-hover:underline">
        Batafsil →
      </span>
    </Link>
  );
}

export function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <Link href={`/ustozlar/${teacher.slug}`} className="group text-center">
      <div className="mx-auto mb-3 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-blue-700 to-primary text-3xl font-extrabold text-white transition group-hover:scale-105">
        {teacher.initials}
      </div>
      <h3 className="text-[17px] font-bold">{teacher.name}</h3>
      <p className="text-sm text-muted">
        {teacher.subject} · {teacher.experience}
      </p>
    </Link>
  );
}

export function ResultCard({ result }: { result: Result }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <div className="grid h-28 place-items-center bg-gradient-to-br from-navy to-primary text-3xl font-extrabold text-white">
        {result.initials}
      </div>
      <div className="p-4">
        <h3 className="font-bold">{result.name}</h3>
        <p className="font-extrabold text-success">{result.score}</p>
        <p className="text-sm text-muted">{result.note}</p>
      </div>
    </div>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-2xl border border-line bg-bg p-6">
      <div className="mb-2 font-bold text-amber">
        {"★".repeat(review.rating)}
      </div>
      <p className="mb-3.5 text-slate-700">&ldquo;{review.text}&rdquo;</p>
      <div className="flex items-center gap-2.5 font-bold">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-blue text-white">
          {review.initials}
        </span>
        {review.name}
      </div>
    </div>
  );
}

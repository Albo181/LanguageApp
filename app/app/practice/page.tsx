import { PracticeRunner } from "@/components/practice-runner";

export default function PracticeHubPage() {
  return (
    <section className="section py-6">
      <h1 className="text-3xl font-black">Practice Hub</h1>
      <p className="mt-2 text-slate-600">Cloze, correct-form, sentence ordering, dictation, and dialogue mode in one engine.</p>
      <div className="mt-5">
        <PracticeRunner />
      </div>
    </section>
  );
}

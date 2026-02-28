import { QuizApp } from "@/components/quiz/QuizApp";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <main className="min-h-screen">
      <QuizApp />
      <Toaster />
    </main>
  );
}
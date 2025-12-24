import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookText,
  Code2,
  FileText,
  Lightbulb,
  CalendarDays,
  HelpCircle,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    title: 'Study Material Summarizer',
    description: 'Get concise, exam-focused summaries from long notes or PDFs.',
    href: '/summarizer',
    icon: BookText,
    imageId: 'dashboard-summarizer',
  },
  {
    title: 'Code Snippet Explainer',
    description: 'Understand code with clear explanations and debugging steps.',
    href: '/code-explainer',
    icon: Code2,
    imageId: 'dashboard-code-explainer',
  },
  {
    title: 'AI Resume Builder',
    description: 'Generate resumes tailored to specific job descriptions.',
    href: '/resume-builder',
    icon: FileText,
    imageId: 'dashboard-resume-builder',
  },
  {
    title: 'Project Idea Generator',
    description: 'Discover project ideas based on your skills and interests.',
    href: '/project-ideas',
    icon: Lightbulb,
    imageId: 'dashboard-project-ideas',
  },
  {
    title: 'Exam & Submission Schedule',
    description: 'Keep track of all important academic deadlines.',
    href: '/schedule',
    icon: CalendarDays,
    imageId: 'dashboard-schedule',
  },
  {
    title: 'Academic Q&A',
    description: 'Ask questions about your syllabus, curriculum, and subjects.',
    href: '/summarizer', // Re-using summarizer for this, as it's the closest academic tool.
    icon: HelpCircle,
    imageId: 'dashboard-q-and-a',
  },
];

export default function Home() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Hello, Student!
        </h1>
        <p className="text-muted-foreground">
          Your AI-powered campus assistant is here to help.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const placeholder = PlaceHolderImages.find(
            (p) => p.id === feature.imageId
          );
          return (
            <Link href={feature.href} key={feature.title} className="block">
              <Card className="h-full transition-all hover:shadow-lg hover:-translate-y-1 duration-300 ease-in-out">
                <CardHeader className="pb-4">
                  {placeholder && (
                    <div className="relative aspect-video w-full mb-4">
                      <Image
                        src={placeholder.imageUrl}
                        alt={placeholder.description}
                        fill
                        className="rounded-md object-cover"
                        data-ai-hint={placeholder.imageHint}
                      />
                    </div>
                  )}
                   <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold tracking-tight">
                      {feature.title}
                    </CardTitle>
                    <feature.icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

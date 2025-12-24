import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const schedule = [
  { id: 1, subject: "Data Structures", type: "Mid-Term Exam", date: "2024-10-15", status: "Upcoming" },
  { id: 2, subject: "Algorithms", type: "Assignment 2", date: "2024-10-18", status: "Upcoming" },
  { id: 3, subject: "Operating Systems", type: "Project Phase 1", date: "2024-10-22", status: "Upcoming" },
  { id: 4, subject: "Database Systems", type: "Quiz 3", date: "2024-10-12", status: "Due Soon" },
  { id: 5, subject: "Software Engineering", type: "Lab Report", date: "2024-10-05", status: "Completed" },
  { id: 6, subject: "Computer Networks", type: "Mid-Term Exam", date: "2024-10-25", status: "Upcoming" },
  { id: 7, subject: "Machine Learning", type: "Project Proposal", date: "2024-11-01", status: "Upcoming" },
];

const getStatusBadgeVariant = (status: string): "secondary" | "destructive" | "default" | "outline" => {
  switch (status) {
    case "Upcoming":
      return "secondary";
    case "Due Soon":
      return "destructive";
    case "Completed":
      return "default";
    default:
      return "outline";
  }
};


export default function SchedulePage() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Exam & Submission Schedule</h1>
        <p className="text-muted-foreground">
          Here's a list of your upcoming academic events.
        </p>
      </div>
      <Card>
        <CardContent className="p-0">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {schedule.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.subject}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell className="text-right">
                    <Badge variant={getStatusBadgeVariant(item.status)} className="capitalize">
                        {item.status}
                    </Badge>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
      </Card>
    </main>
  );
}

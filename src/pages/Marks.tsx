import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface StudentMark {
  id: string;
  name: string;
  rollNumber: string;
  marks: string;
  grade: string;
}

const Marks = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedExam, setSelectedExam] = useState("");

  const [students, setStudents] = useState<StudentMark[]>([
    { id: "1", name: "John Doe", rollNumber: "CS2021001", marks: "85", grade: "A" },
    { id: "2", name: "Jane Smith", rollNumber: "CS2021002", marks: "92", grade: "A+" },
    { id: "3", name: "Mike Johnson", rollNumber: "EE2021015", marks: "78", grade: "B+" },
    { id: "4", name: "Sarah Williams", rollNumber: "CS2021003", marks: "88", grade: "A" },
    { id: "5", name: "David Brown", rollNumber: "CS2021004", marks: "75", grade: "B" },
  ]);

  const calculateGrade = (marks: number): string => {
    if (marks >= 90) return "A+";
    if (marks >= 85) return "A";
    if (marks >= 80) return "A-";
    if (marks >= 75) return "B+";
    if (marks >= 70) return "B";
    if (marks >= 65) return "B-";
    if (marks >= 60) return "C+";
    if (marks >= 55) return "C";
    if (marks >= 50) return "D";
    return "F";
  };

  const handleMarksChange = (id: string, value: string) => {
    const marks = parseInt(value) || 0;
    const grade = calculateGrade(marks);
    
    setStudents(students.map(student =>
      student.id === id ? { ...student, marks: value, grade } : student
    ));
  };

  const handleSave = () => {
    toast({
      title: "Marks Saved",
      description: "Student marks have been updated successfully.",
    });
  };

  const averageMarks = students.reduce((sum, student) => 
    sum + (parseInt(student.marks) || 0), 0) / students.length;

  const getGradeDistribution = () => {
    const distribution: { [key: string]: number } = {};
    students.forEach(student => {
      distribution[student.grade] = (distribution[student.grade] || 0) + 1;
    });
    return distribution;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <header className="bg-card shadow-md border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Marks Management</h1>
          </div>
          <Button onClick={handleSave} className="gap-2">
            <Save className="w-4 h-4" />
            Save Marks
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          {/* Controls */}
          <Card>
            <CardHeader>
              <CardTitle>Select Subject & Exam</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cs301">CS301 - Data Structures</SelectItem>
                    <SelectItem value="cs302">CS302 - Algorithms</SelectItem>
                    <SelectItem value="cs303">CS303 - Database Systems</SelectItem>
                    <SelectItem value="cs304">CS304 - Operating Systems</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <Select value={selectedExam} onValueChange={setSelectedExam}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select exam type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="midterm">Mid-term Exam</SelectItem>
                    <SelectItem value="final">Final Exam</SelectItem>
                    <SelectItem value="assignment">Assignment</SelectItem>
                    <SelectItem value="quiz">Quiz</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Class Average</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{averageMarks.toFixed(1)}%</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Highest Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  {Math.max(...students.map(s => parseInt(s.marks) || 0))}%
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Students Graded</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{students.length}</div>
              </CardContent>
            </Card>
          </div>

          {/* Marks Entry Table */}
          <Card>
            <CardHeader>
              <CardTitle>Enter Marks</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Marks (out of 100)</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-medium">{student.rollNumber}</TableCell>
                      <TableCell>{student.name}</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={student.marks}
                          onChange={(e) => handleMarksChange(student.id, e.target.value)}
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          student.grade.startsWith('A') ? 'bg-green-100 text-green-700' :
                          student.grade.startsWith('B') ? 'bg-blue-100 text-blue-700' :
                          student.grade.startsWith('C') ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {student.grade}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Grade Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Grade Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(getGradeDistribution()).map(([grade, count]) => (
                  <div key={grade} className="p-4 border rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{count}</div>
                    <div className="text-sm text-muted-foreground">Grade {grade}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Marks;

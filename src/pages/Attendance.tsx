import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Calendar as CalendarIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  present: boolean;
}

const Attendance = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [students, setStudents] = useState<Student[]>([
    { id: "1", name: "John Doe", rollNumber: "CS2021001", present: false },
    { id: "2", name: "Jane Smith", rollNumber: "CS2021002", present: false },
    { id: "3", name: "Mike Johnson", rollNumber: "EE2021015", present: false },
    { id: "4", name: "Sarah Williams", rollNumber: "CS2021003", present: false },
    { id: "5", name: "David Brown", rollNumber: "CS2021004", present: false },
  ]);

  const handleAttendanceToggle = (id: string) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, present: !student.present } : student
    ));
  };

  const handleSubmit = () => {
    const presentCount = students.filter(s => s.present).length;
    const percentage = ((presentCount / students.length) * 100).toFixed(1);
    
    toast({
      title: "Attendance Recorded",
      description: `${presentCount}/${students.length} students present (${percentage}%)`,
    });
  };

  const handleMarkAll = (present: boolean) => {
    setStudents(students.map(student => ({ ...student, present })));
  };

  const presentCount = students.filter(s => s.present).length;
  const attendancePercentage = students.length > 0 
    ? ((presentCount / students.length) * 100).toFixed(1) 
    : "0";

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <header className="bg-card shadow-md border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Attendance Tracking</h1>
          </div>
          <Button onClick={handleSubmit} className="gap-2">
            <CalendarIcon className="w-4 h-4" />
            Submit Attendance
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          {/* Controls */}
          <Card>
            <CardHeader>
              <CardTitle>Select Class & Date</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cs301">CS301 - Data Structures</SelectItem>
                    <SelectItem value="cs302">CS302 - Algorithms</SelectItem>
                    <SelectItem value="cs303">CS303 - Database Systems</SelectItem>
                    <SelectItem value="ee201">EE201 - Circuit Theory</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md bg-background"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleMarkAll(true)}>
                  Mark All Present
                </Button>
                <Button variant="outline" onClick={() => handleMarkAll(false)}>
                  Mark All Absent
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Total Students</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{students.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Present</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{presentCount}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Attendance Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{attendancePercentage}%</div>
              </CardContent>
            </Card>
          </div>

          {/* Attendance List */}
          <Card>
            <CardHeader>
              <CardTitle>Student Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <Checkbox
                        checked={student.present}
                        onCheckedChange={() => handleAttendanceToggle(student.id)}
                        id={student.id}
                      />
                      <label
                        htmlFor={student.id}
                        className="flex-1 cursor-pointer flex justify-between"
                      >
                        <span className="font-medium">{student.name}</span>
                        <span className="text-muted-foreground">{student.rollNumber}</span>
                      </label>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      student.present 
                        ? "bg-green-100 text-green-700" 
                        : "bg-red-100 text-red-700"
                    }`}>
                      {student.present ? "Present" : "Absent"}
                    </div>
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

export default Attendance;

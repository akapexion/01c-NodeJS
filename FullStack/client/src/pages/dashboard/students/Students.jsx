
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Link } from 'react-router-dom'
import { ArrowUpIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import api from "../../../services/api"
import { useEffect, useState } from "react"


export function Students() {
  const [students, setStudents] = useState([]);

  const getStudents = async() => {
    try{
      const response = await api.get("/students");
      console.log(response.students);
      setStudents(response.students);
    }
    catch(err){
      console.error(err);
    }
  }

  useEffect(() => {
      getStudents();
  }, []);

  return (
    <div className="w-full space-y-4">

      <div className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Students
        </h2>
        <p className="text-sm text-muted-foreground">
          Manage and view all registered students.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Link to="/dashboard/create-student">
      <Button variant="outline">
        Add New
        
        </Button>
        </Link>
    </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableCaption>
            List of all registered students.
          </TableCaption>

          <TableHeader>
            <TableRow>
              <TableHead>Student ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">
                  {student._id}
                </TableCell>

                <TableCell className="font-medium">
                  {student.fullName}
                </TableCell>

                <TableCell>
                  {student.email}
                </TableCell>

                <TableCell>
                  {student.stdClass}
                </TableCell>

                <TableCell>
                  {student.gender}
                </TableCell>

                <TableCell>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                      student.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {student.stdStatus}
                  </span>
                </TableCell>

                <TableCell>
                    <Button variant="outline">Edit</Button>
                    <Button variant="outline">Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>

          <TableFooter>
            <TableRow>
              <TableCell colSpan={6}>
                Total Students: 
              </TableCell>

              <TableCell>
                Active: 
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  )
}

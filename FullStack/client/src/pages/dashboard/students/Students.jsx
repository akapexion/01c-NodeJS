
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
import { ArrowUpIcon, Check, CircleX, SquarePen, Trash } from "lucide-react"
import { Button } from "@/components/ui/button"
import api from "../../../services/api"
import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import toast from "react-hot-toast"


export function Students() {
  const [students, setStudents] = useState([]);
  const [editingID, setEditingID] = useState(null);

  const [editStdName, setEditStdName] = useState("AQIB");
  const [editStdEmail, setEditStdEmail] = useState("");
  const [editStdClass, setEditStdClass] = useState("");
  const [editStdGender, setEditStdGender] = useState("");
  const [editStdStatus, setEditStdStatus] = useState("");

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

  const handleEdit = (std) => {
    setEditingID(std._id);
    setEditStdName(std.fullName);
    setEditStdEmail(std.email);
    setEditStdClass(std.stdClass);
    setEditStdGender(std.gender);
    setEditStdStatus(std.stdStatus);

    console.log(editingID);
  }

  const handleSave = async(id) => {
      try{
          const res = await api.put(`/editstudent/${id}`, {
            name : editStdName, 
            email : editStdEmail, 
            stdClass : editStdClass, 
            gender :editStdGender, 
            status : editStdStatus
          });
          console.log(res.message);
          setEditingID(null);
          toast.success(res.message);
      }
      catch(err){
        console.error(err);
      }
  }

  useEffect(() => {
      getStudents();
  }, [students]);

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
            {students.map((student, index) => (
              <TableRow key={student._id}>
                <TableCell className="font-medium">
                  {index+1}
                </TableCell>

                <TableCell className="font-medium">
                  {
                    editingID == student._id ?
                    <Input type="text" value={editStdName} onChange={(e) => setEditStdName(e.target.value)} />
                    :
                  student.fullName
                  
                  }
                </TableCell>

                <TableCell>
                  {
                    editingID == student._id ?
                    <Input type="text" value={editStdEmail} onChange={(e) => setEditStdEmail(e.target.value)} />
                    :
                  student.email
                  
                  }
                </TableCell>

                <TableCell>
                  {
                  editingID == student._id ?
                    <Select value={editStdClass}
                    onValueChange={setEditStdClass}
                   >
                    <SelectTrigger id="class">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="grade-1">Grade 1</SelectItem>
                        <SelectItem value="grade-2">Grade 2</SelectItem>
                        <SelectItem value="grade-3">Grade 3</SelectItem>
                        <SelectItem value="grade-4">Grade 4</SelectItem>
                        <SelectItem value="grade-5">Grade 5</SelectItem>
                        <SelectItem value="grade-6">Grade 6</SelectItem>
                        <SelectItem value="grade-7">Grade 7</SelectItem>
                        <SelectItem value="grade-8">Grade 8</SelectItem>
                        <SelectItem value="grade-9">Grade 9</SelectItem>
                        <SelectItem value="grade-10">Grade 10</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                   :
                  student.stdClass
                  }
                </TableCell>

                <TableCell>
                  {
                  editingID == student._id ?
                    <Select value={editStdGender}
                    onValueChange={setEditStdGender}
                >
                    <SelectTrigger id="gender" >
                      <SelectValue placeholder="Select gender"/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup >
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>

                  :
                  student.gender
                  
                  }
                </TableCell>

                <TableCell>
                  
                    {

                      editingID == student._id ?
                     <Select defaultValue="active"
                     value={editStdStatus}
                    onValueChange={setEditStdStatus}
                     >
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>

                  :

                    student.stdStatus
                    
                    }
                 
                </TableCell>

                <TableCell className="space-x-2">
                  
                  {
                    editingID == student._id ?
                 
                  <>
                      <Button variant="outline" onClick={() => handleSave(student._id)}>
                        <Check />
                      </Button>
                      <Button variant="outline" onClick={() => setEditingID(null)}>
                        <CircleX />
                      </Button>
                    </>

                    :
                    
                    <>
                      <Button variant="outline" onClick={()=>handleEdit(student)}>
                        <SquarePen />
                      </Button>
                      <Button variant="outline">
                        <Trash />
                      </Button>
                    </>
                     }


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

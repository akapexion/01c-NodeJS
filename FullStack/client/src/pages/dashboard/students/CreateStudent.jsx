
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"
import axios from 'axios'
import toast from "react-hot-toast"
import api from "../../../services/api"

export function CreateStudent() {

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [dob, setDob] = useState(null);
  const [gender, setGender] = useState("male");

  // Academic Information
  const [stdId, setStdId] = useState("");
  const [stdClass, setStdClass] = useState("");
  const [stdAcadYear, setStdAcadYear] = useState("");
  const [stdStatus, setStdStatus] = useState("");


  const handleSubmission = async(e) => {
    e.preventDefault();
    try{
        const response = await api.post(`/createstudent`, {
          fullName,
          email,
          number,
          dob,
          gender,
          stdId,
          stdClass,
          stdAcadYear,
          stdStatus
        });
        console.log(response);
        toast.success(response);
        setFullName("");
        setEmail("");
        setNumber("");
        setDob("");
        setGender("");

        setStdId("");
        setStdClass("");
        setStdAcadYear("");
        setStdStatus("");
        
    }
    catch(err){
      console.error(err);
    }
  }


  return (
    <div className="w-full max-w-3xl">
      <form onSubmit={handleSubmission}>
        <FieldGroup>

          {/* PERSONAL INFORMATION */}
          <FieldSet>
            <FieldLegend>ADD Student Record</FieldLegend>
            <FieldDescription>
              Enter the student's personal details.
            </FieldDescription>

            <FieldGroup>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="firstName">
                    Full Name
                  </FieldLabel>
                  <Input
                    id="firstName"
                    placeholder="Enter full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="email">
                    Email Address
                  </FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="phone">
                    Phone Number
                  </FieldLabel>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+92 300 1234567"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="dob">
                    Date of Birth
                  </FieldLabel>
                  <Input
                    id="dob"
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="gender">
                    Gender
                  </FieldLabel>

                  <Select
                  value={gender}
                    onValueChange={setGender}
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

                </Field>
              </div>
            </FieldGroup>
          </FieldSet>

          <FieldSeparator />

          {/* ACADEMIC INFORMATION */}
          <FieldSet>
            <FieldLegend>Academic Information</FieldLegend>
            <FieldDescription>
              Assign the student to a class and academic section.
            </FieldDescription>

            <FieldGroup>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="studentId">
                    Student ID
                  </FieldLabel>
                  <Input
                    id="studentId"
                    placeholder="e.g. STU001"
                    value={stdId}
                    onChange={(e) => setStdId(e.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="class">
                    Class
                  </FieldLabel>
                  <Select 
                   value={stdClass}
                    onValueChange={setStdClass}>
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
                </Field>

                <Field>
                  <FieldLabel htmlFor="academicYear">
                    Academic Year
                  </FieldLabel>
                  <Select 
                  value={stdAcadYear}
                  onValueChange={setStdAcadYear}
                  >
                    <SelectTrigger id="academicYear">
                      <SelectValue placeholder="Select academic year" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="2026-2027">
                          2026-2027
                        </SelectItem>
                        <SelectItem value="2027-2028">
                          2027-2028
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="status">
                    Student Status
                  </FieldLabel>
                  <Select defaultValue="active" value={stdStatus}
                    onValueChange={setStdStatus}>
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
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>

          {/* ACTIONS */}
          <Field orientation="horizontal">
            <Button type="submit">
              Register Student
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}

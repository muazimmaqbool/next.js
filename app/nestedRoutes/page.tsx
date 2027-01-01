"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation"
const students = [
    { id: 1, name: "Ayaan", age: 20, marks: 85 },
    { id: 2, name: "Zaid", age: 21, marks: 92 },
    { id: 3, name: "Fatima", age: 19, marks: 78 },
    { id: 4, name: "Maryam", age: 22, marks: 88 },
    { id: 5, name: "Yusuf", age: 20, marks: 95 },
  ];
export default function NestedRoutesPage() {
  const [student, setStudent] = useState("");
  const[age,setage]=useState("")
  const router = useRouter();
  const pathName=usePathname();
  //
  console.log("Current route:", pathName); // Log the current route to the console

  const handleSubmit = () => {
    if (!student.trim()) return;
    if(student.trim() && age.trim()){
      router.push(`${pathName}/${student}/${age}`); // or router.push(`/nestedRoutes/${student}/${age}`);
    }
    if(student.trim() && !age.trim()){
      router.push(`${pathName}/${student}`); // or router.push(`/nestedRoutes/${student}`);
    }
  };
  return (
    <div className="flex items-center gap-4">
      <label className="block text-lg font-medium text-gray-300">Select Student</label>
      <select className="border border-gray-300 rounded-md p-2" value={student} onChange={(e) => setStudent(e.target.value)}>
        <option value="" className="text-gray-500">
          Choose a student
        </option>

        {students.map((item) => (
          <option className="text-gray-800" key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>
      <label>Age:</label>
       <input
        type="number"
        placeholder="Enter age  "
        value={age}
        onChange={(e) => setage(e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={handleSubmit}>
        View Student
      </button>
    </div>
  );
}

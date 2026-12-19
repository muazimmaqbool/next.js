type studentsPageProps = {
  params: Promise<{ name: string }>;
};

//route: /nestedRoutes/zaid
export default async function StuentsList({ params }: studentsPageProps) {
  const students = [
    { id: 1, name: "Ayaan", age: 20, marks: 85 },
    { id: 2, name: "Zaid", age: 21, marks: 92 },
    { id: 3, name: "Fatima", age: 19, marks: 78 },
    { id: 4, name: "Maryam", age: 22, marks: 88 },
    { id: 5, name: "Yusuf", age: 20, marks: 95 },
  ];

  const{name}=await params;

  const student=students.find((u)=>u.name.toLocaleLowerCase()===name.toLocaleLowerCase())
  if(!student){
    return(<h1>Student not found</h1>)
  }
  return(
    <div>
        <h1>Student {student.name}</h1>
        <p>Marks: {student.marks}</p>
    </div>
  )
}

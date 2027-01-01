import BackButton from "@/components/BackButton";

type studentsPageProps = {
  params: Promise<{ name: string }>;
};

//route: /nestedRoutes/zaid
export default async function StudentsList({ params }: studentsPageProps) {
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
    return(<h1>Student not found, <BackButton/></h1>)
  }
  return(
    <div>
        <h1>Name: {student.name}</h1>
        <p>Marks: {student.marks}</p>
        <BackButton/>
    </div>
  )
}
/*
->Difference between toLowerCase() and toLocaleLowerCase():
    In JavaScript, toLowerCase() converts strings using standard, language-independent Unicode rules, 
                   whereas toLocaleLowerCase() converts strings using locale-specific case mappings.

    Note: For English and most other languages, both methods return the exact same result. 
          However, for languages with unique capitalization rules such as: Turkish, Azeri, or Lithuanian—the outputs differ.


*/
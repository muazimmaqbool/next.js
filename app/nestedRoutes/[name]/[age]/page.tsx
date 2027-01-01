import BackButton from "@/components/BackButton";

type nameAgeProps={
    params:Promise<{name:string,age:string}>
}

//route: /nestedRoute/zaid/21
export default async function NameAge({params}:nameAgeProps) {
  const students = [
    { id: 1, name: "Ayaan", age: 20, marks: 85 },
    { id: 2, name: "Zaid", age: 21, marks: 92 },
    { id: 3, name: "Fatima", age: 19, marks: 78 },
    { id: 4, name: "Maryam", age: 22, marks: 88 },
    { id: 5, name: "Ayaan", age: 23, marks: 95 },
    { id: 6, name: "Fatima", age: 18, marks: 82 },
    { id: 7, name: "Yusuf", age: 21, marks: 90 },
    { id: 8, name: "Zaid", age: 19, marks: 75 },
  ];
  const{name,age}=await params;
  //or
//   const pageParms=await params;
//   const name=pageParms.name;
//   const age=pageParms.age;

  const student=students.find((std)=>std.name.toLocaleLowerCase()===name.toLocaleLowerCase() && std.age.toString()===age);
   if(!student){
    return(<h1>Student not found, <BackButton/></h1>)
  }
  return(
    <div>
        <h1>Student {student.name}</h1>
        <p>Age: {student.age}</p>
        <p>Marks : {student.marks}</p>
        <BackButton/>
    </div>
  )
}

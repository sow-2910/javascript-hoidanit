console.log("Lab 01");

 
const fullName ="Thành Phát";
let birthYear= 2006;
const isStudent = true;


const today = new Date();
const currentYear = today.getFullYear();
const myAge = currentYear - birthYear;

const output = `
Tên: ${fullName}
Tuổi: ${myAge}
Sinh viên: ${isStudent}
`;
console.log(output);
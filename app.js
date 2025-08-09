const { hasPassingGrade } = require('./utils.js');


const studentName = "Jared Mariano Flores"
const grades = [92, 94, 96, 98, 100]

const studentDetails = {
  major: "Major in Information Technology",
  year: 4
}

const calculateAverage = (grades) => {
  return (grades[0] + grades[1] + grades[2] + grades[3] + grades[4]) / grades.length;
};
const averageGrade = calculateAverage(grades);

console.log(`Student: ${studentName}`);
console.log("Major: " + studentDetails.major);
console.log("Year: " + studentDetails.year);
console.log(`Grades: ${grades.join(", ")}`);
console.log(`Average Grade: ${averageGrade}`);

if (hasPassingGrade(averageGrade)) {
  console.log("Congratulations! You have a passing average.");
} else {
  console.log("You need to improve your average grade.");
}

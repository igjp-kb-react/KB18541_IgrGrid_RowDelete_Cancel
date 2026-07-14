export interface Employee {
  id: number;
  name: string;
  age: number;
  gender: string;
  department: string;
  position: string;
  city: string;
  hireDate: string;
}

const firstNames = [
  "John",
  "Jane",
  "Bob",
  "Alice",
  "Tom",
  "Emily",
  "Michael",
  "Sarah",
  "David",
  "Laura",
  "James",
  "Emma",
  "Robert",
  "Olivia",
  "William",
  "Sophia",
  "Daniel",
  "Isabella",
  "Matthew",
  "Mia",
  "Andrew",
  "Charlotte",
  "Joseph",
  "Amelia",
  "Ryan",
];

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Perez",
  "Thompson",
  "White",
  "Harris",
  "Clark",
];

const departments = ["Sales", "Engineering", "Marketing", "HR", "Finance", "Support", "Legal", "IT"];
const positions = ["Manager", "Senior Staff", "Staff", "Associate", "Director", "Lead"];
const cities = [
  "New York",
  "Los Angeles",
  "Chicago",
  "Houston",
  "Phoenix",
  "Philadelphia",
  "San Antonio",
  "San Diego",
  "Dallas",
  "San Jose",
];

const employeeCount = 50;

export const employeeData: Employee[] = Array.from({ length: employeeCount }, (_, index) => {
  const id = index + 1;
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[index % lastNames.length];
  const age = 22 + (index % 40);
  const gender = index % 2 === 0 ? "Male" : "Female";
  const department = departments[index % departments.length];
  const position = positions[index % positions.length];
  const city = cities[index % cities.length];
  const hireYear = 2005 + (index % 20);
  const hireMonth = String((index % 12) + 1).padStart(2, "0");
  const hireDay = String((index % 28) + 1).padStart(2, "0");
  const hireDate = `${hireYear}-${hireMonth}-${hireDay}`;

  return {
    id,
    name: `${firstName} ${lastName}`,
    age,
    gender,
    department,
    position,
    city,
    hireDate,
  };
});

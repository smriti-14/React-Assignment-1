import calculateTax from './tax.js';

import { getEmployeeDetails } from './employee.js';

const employeeId = 1;
const employee = getEmployeeDetails(employeeId);
const tax = calculateTax(employee.salary);

console.log("Employee Details:");
console.log("ID:", employee.id);
console.log("Name:", employee.name);
console.log("Salary:", employee.salary);
console.log("Tax:", tax);
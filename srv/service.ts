const cds = require('@sap/cds');

module.exports = class LoopService extends cds.ApplicationService {

    async init() {

        const employees = [
            { ID: 101, Name: "Ahmed", Salary: 30000, Dept: "IT" },
            { ID: 102, Name: "Rahul", Salary: 40000, Dept: "HR" },
            { ID: 103, Name: "Priya", Salary: 50000, Dept: "Finance" },
            { ID: 104, Name: "Amit", Salary: 35000, Dept: "IT" }
        ];

        this.on('testForLoop', async () => {

            let result = "";

            for (let i = 0; i < employees.length; i++) {

                const emp = employees[i];

                console.log("FOR LOOP INDEX:", i);
                console.log("EMPLOYEE:", emp.Name);
                console.log("SALARY:", emp.Salary);

                result += emp.Name + " - " + emp.Salary + "\n";
            }

            return result;
        });

        this.on('testForOfLoop', async () => {

            let result = "";

            for (const emp of employees) {

                console.log("EMPLOYEE:", emp.Name);
                console.log("DEPARTMENT:", emp.Dept);

                result += emp.Name + " - " + emp.Dept + "\n";
            }

            return result;
        });

        this.on('testForInLoop', async () => {

            let result = "";

            for (const index in employees) {

                const emp = employees[index];

                console.log("INDEX:", index);
                console.log("EMPLOYEE:", emp.Name);

                result += index + " - " + emp.Name + "\n";
            }

            return result;
        });

        this.on('testAllLoops', async () => {
            for (let i = 0; i < employees.length; i++) {
                console.log(i, employees[i]);
            }

            for (const emp of employees) {
                console.log(emp);
            }
            for (const index in employees) {
                console.log(index, employees[index]);
            }

            return "All loops executed successfully";
        });

        return super.init();
    }
};
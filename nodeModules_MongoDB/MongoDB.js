use companyDB
db.createCollection('employees');

// 1=======================
db.employees.insertMany(
    [
    {
        empId: 101,
        name: 'Rahul',
        department: "IT",
        salary: 65000,
        experience: 5
    },
    {
        empId: 102,
        name: 'Priya',
        department: "HR",
        salary: 45000,
        experience: 3
    },
    {
        empId: 103,
        name: 'Amit',
        department: "IT",
        salary: 75000,
        experience: 7
    },
    {
        empId: 104,
        name: 'Neha',
        department: "Finance",
        salary: 55000,
        experience: 4
    },
    {
        empId: 105,
        name: 'Karan',
        department: "HR",
        salary: 40000,
        experience: 2
    },
    {
        empId: 106,
        name: 'Rohit',
        department: "Finance",
        salary: 85000,
        experience: 8
    },
    {
        empId: 107,
        name: 'Sneha',
        department: "IT",
        salary: 90000,
        experience: 9
    },
    {
        empId: 108,
        name: 'Ankit',
        department: "HR",
        salary: 35000,
        experience: 1
    }
]
)

// 2=======================
db.employees.find({department: "IT"});

// 3=======================
db.employees.find({salary: {$gt: 50000}});

// 4=======================
db.employees.updateOne({empId: 102}, {$set: {salary: 50000}});
const fs = require('fs');

fs.mkdir('./employees', (err) => {
    if (err) console.log(err);
    else console.log('Folder creation successful');
})

const data = [
    {
        id:101,
        name: 'Rahul',
        dept: 'IT',
        salary: 55000
    }
]

fs.writeFile('./employees/employee.txt', JSON.stringify(data, null, 2), (err) => {
    if (err) console.log(err);
    else console.log('File creation successful');
})

const newData = [
    {
        id:102,
        name: 'Priya',
        dept: 'HR',
        salary: 45000
    },
    {
        id:103,
        name: 'Amit',
        dept: 'Finance',
        salary: 65000
    }
]

fs.readFile('./employees/employee.txt', 'utf8', (err, data) => {
    if (err) console.log(err);

    const oldData = JSON.parse(data);

    oldData.push(...newData);

    fs.writeFile('./employees/employee.txt', JSON.stringify(oldData, null, 2), (err) => {
        if (err) console.log(err);
        else console.log('New data added');
    })
})

fs.rename('./employees/employee.txt', './employees/employee_records.', (err) => {
    if (err) console.log(err);
    else console.log('File name changed');
});
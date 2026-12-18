// Select database
db = db.getSiblingDB("companyDB");

// Initial employee records
db.employees.insertMany([
    {
        id: 1,
        name: "Anil Kumar",
        department: "HR",
        designation: "Manager",
        salary: 55000,
        leavesLeft: 12
    },
    {
        id: 2,
        name: "Pooja Sharma",
        department: "IT",
        designation: "Developer",
        salary: 60000,
        leavesLeft: 8
    },
    {
        id: 3,
        name: "Rahul Verma",
        department: "IT",
        designation: "Tester",
        salary: 45000,
        leavesLeft: 0
    },
    {
        id: 4,
        name: "Sneha Nair",
        department: "Finance",
        designation: "Accountant",
        salary: 48000,
        leavesLeft: 5
    },
    {
        id: 5,
        name: "Karan Malhotra",
        department: "HR",
        designation: "Executive",
        salary: 35000,
        leavesLeft: 10
    },
    {
        id: 6,
        name: "Divya Reddy",
        department: "Finance",
        designation: "Analyst",
        salary: 52000,
        leavesLeft: 0
    }
]);


// Insert new IT employee
db.employees.insertOne({
    id: 7,
    name: "Meera Joshi",
    department: "IT",
    designation: "Developer",
    salary: 58000,
    leavesLeft: 15
});

// Display all IT employees
db.employees.find({
    department: "IT"
});


//Q6. Salary Search
db.employees.find(
    {
        salary: {
            $gte: 45000,
            $lte: 55000
        }
    },
    {
        _id: 0,
        name: 1,
        salary: 1
    }
);


Q7.

    db.employees.find({
        department: {
            $in: ["HR", "Finance"]
        },
        leavesLeft: {
            $gte: 1
        }
    }).sort({
        salary: -1
    });


Q8.

    // Increase salary of all IT employees by 4000
    db.employees.updateMany(
        {
            department: "IT"
        },
        {
            $inc: {
                salary: 4000
            }
        }
    );

// Add team-lead skill to employee with id 2
db.employees.updateOne(
    {
        id: 2
    },
    {
        $addToSet: {
            skills: "team-lead"
        }
    }
);

// Display updated IT employees
db.employees.find({
    department: "IT"
});

Q9.

    db.employees.bulkWrite(
        [
            // 1. Insert employee with id 8
            {
                insertOne: {
                    document: {
                        id: 8,
                        name: "Aarav Singh",
                        department: "HR",
                        designation: "Assistant",
                        salary: 42000,
                        leavesLeft: 6
                    }
                }
            },

            // 2. Reduce leaves of employee 1 by 2
            {
                updateOne: {
                    filter: {
                        id: 1
                    },
                    update: {
                        $inc: {
                            leavesLeft: -2
                        }
                    }
                }
            },

            // 3. Set salary of employee 25 to 40000
            // Create employee if not found
            {
                updateOne: {
                    filter: {
                        id: 25
                    },
                    update: {
                        $set: {
                            salary: 40000
                        }
                    },
                    upsert: true
                }
            },

            // 4. Delete employees with zero leaves
            {
                deleteMany: {
                    filter: {
                        leavesLeft: 0
                    }
                }
            }
        ],
        {
            ordered: true
        }
    );

// Display final employee records
db.employees.find().sort({
    id: 1
});

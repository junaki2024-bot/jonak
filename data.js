let students = [
    { id: 1, name: "Junaki", email: "jonaki@mail.com", phone: "01711111111", room: "101", dob: "2002-05-12", address: "Dhaka", gender: "Female" },
    { id: 2, name: "Sara Rahman", email: "sara@mail.com", phone: "01722222222", room: "102", dob: "2003-07-23", address: "Dhaka", gender: "Female" },
    { id: 3, name: "Trisna", email: "trisna@mail.com", phone: "017333333333", room: "103", dob: "2002-05-13", address: "Dhaka", gender: "Female" },
    { id: 4, name: "Athoi", email: "athoi@mail.com", phone: "0174444444444", room: "104", dob: "2003-07-25", address: "Dhaka", gender: "Female" },
    { id: 5, name: "Sumaiya", email: "sumaiya@mail.com", phone: "017555555555", room: "105", dob: "2002-05-14", address: "Dhaka", gender: "Female" },
    { id: 6, name: "Henadi", email: "henadi@mail.com", phone: "0176666666666", room: "106", dob: "2003-07-26", address: "Dhaka", gender: "Female" }
];




let rooms = [
    { id: 1, no: "101", type: "Single", capacity: 1, occupied: 1, price: 5000, status: "Occupied" },
    { id: 2, no: "102", type: "Double", capacity: 2, occupied: 1, price: 7000, status: "Available" },
    { id: 3, no: "103", type: "Single", capacity: 1, occupied: 1, price: 5000, status: "Occupied" },
    { id: 4, no: "104", type: "Double", capacity: 2, occupied: 1, price: 7000, status: "Available" },
    { id: 5, no: "105", type: "Single", capacity: 1, occupied: 1, price: 5000, status: "Occupied" },
    { id: 6, no: "106", type: "Double", capacity: 2, occupied: 1, price: 7000, status: "Available" },
    { id: 7, no: "107", type: "Single", capacity: 1, occupied: 1, price: 5000, status: "Occupied" },
    { id: 8, no: "108", type: "Double", capacity: 2, occupied: 1, price: 7000, status: "Available" },
    { id: 9, no: "109", type: "Single", capacity: 1, occupied: 1, price: 5000, status: "Occupied" },
    { id: 10, no: "110", type: "Double", capacity: 2, occupied: 1, price: 7000, status: "Available" }

];


let payments = [
    { id: 1, receipt: 101, student: "Junaki", amount: 5000, date: "2026-01-10", method: "Cash", status: "Paid" },
    { id: 2, receipt: 102, student: "Sara Rahman", amount: 7000, date: "2026-01-11", method: "Bank Transfer", status: "Pending" },
    { id: 3, receipt: 103, student: "Trisna", amount: 5000, date: "2026-01-12", method: "Cash", status: "Paid" },
    { id: 4, receipt: 104, student: "Athoi", amount: 7000, date: "2026-01-13", method: "Bank Transfer", status: "Pending" },
    { id: 5, receipt: 105, student: "Sumaiya", amount: 5000, date: "2026-01-14", method: "Cash", status: "Paid" },
    { id: 6, receipt: 106, student: "Henadi", amount: 7000, date: "2026-01-15", method: "Bank Transfer", status: "Pending" }



];
let complaints = [
    { id: 1, student: "Junaki", issue: "Leaking faucet", date: "2026-01-12", status: "Pending" },
    { id: 2, student: "Sara Rahman", issue: "Broken chair", date: "2026-01-13", status: "Resolved" },
    { id: 3, student: "Alex Khan", issue: "No hot water", date: "2026-01-14", status: "Pending" },
    { id: 4, student: "Athoi", issue: "Leaking faucet", date: "2026-01-15", status: "Pending" },
    { id: 5, student: "Sumaiya", issue: "Broken chair", date: "2026-01-16", status: "Resolved" },
    { id: 6, student: "Mimi", issue: "No hot water", date: "2026-01-17", status: "Pending" }

];


let staff = [
    { id: 1, name: "Mr. Karim", position: "Warden", phone: "01733333333", shift: "Morning", salary: 3000 },
    { id: 2, name: "Ms. Rohima", position: "Warden", phone: "01722222222", shift: "Night", salary: 6000 },
    { id: 3, name: "Mr.Rahim", position: "Warden", phone: "017444444444", shift: "Morning", salary: 9000 },
    { id: 4, name: "Md. Fardin Khan", position: "Warden", phone: "0176666666", shift: "Night", salary: 6000 },
    { id: 5, name: "Mr. Badol", position: "Warden", phone: "017888888888", shift: "Morning", salary: 9000 },
    { id: 6, name: "Ms. Korima", position: "Warden", phone: "017999999999", shift: "Night", salary: 3000 }
];
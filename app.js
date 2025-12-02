"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Find logic Questions
// 🟦 BEGINNER QUESTIONS (find basics)
// <------------------------------------>
const nums = [10, 22, 55, 65, 30, 99];
const find_ = nums.find((n => n > 50));
console.log(find_);
const values = [3, 7, 9, 12, 15];
const even = values.find((e => e % 2 === 0));
console.log(even);
const names = ["Ali", "Bilal", "Abdullah", "Hamza"];
const str = names.find((s => s.length > 5));
console.log(str);
// INTERMEDIATE QUESTIONS (objects + conditions)
// <------------------------------------>
const products = [
    { id: 1, name: "Watch" },
    { id: 2, name: "Laptop" },
    { id: 3, name: "Shoes" },
    { id: 4, name: "Shirt" }
];
const pro = products.find((p => p.id === 3));
console.log(pro);
const students = [
    { name: "Ali", score: 70 },
    { name: "Bilal", score: 85 },
    { name: "Hamza", score: 90 }
];
const stu = students.find((s => s.score > 80));
console.log(stu);
const users = [
    { name: "John", role: "user" },
    { name: "Sara", role: "user" },
    { name: "Imran", role: "admin" }
];
const user = users.find((u => u.role === "admin"));
console.log(user);
// 🟧 ADVANCED QUESTIONS (multiple conditions)
// <<---------------------- ---------------->>
const items = [
    { name: "Shirt", price: 1500, category: "clothes" },
    { name: "Laptop", price: 120000, category: "electronics" },
    { name: "Shoes", price: 3500, category: "clothes" }
];
const item = items.find((i => i.price < 2000 && i.category.toLowerCase() === "clothes"));
console.log(item);
const devs = [
    { name: "Ali", skills: ["HTML", "CSS"] },
    { name: "Bilal", skills: ["React", "TS"] },
    { name: "Hamza", skills: ["Next.js"] }
];
const dev = devs.find((d => d.skills[0]?.toLowerCase() === "react"));
console.log(dev);
// 🟥 REAL-WORLD QUESTIONS
// <<---------------------------------------->>
const selectedId = 102;
const products_ = [
    { id: 101, name: "Perfume" },
    { id: 102, name: "Bag" },
    { id: 103, name: "Shoes" }
];
const pro_ = products_.find((p_ => p_.id === selectedId));
console.log(pro_);
const cart = [
    { id: 4, qty: 1 },
    { id: 7, qty: 3 },
    { id: 9, qty: 2 }
];
const cart_item = cart.find((c => c.id === 7));
console.log(cart_item);
const allUsers = ["Bilal", "Hamza", "Asad", "Arsalan"];
const users_ = allUsers.find((a => a.toLowerCase().startsWith("a")));
console.log(users_);
// << ---------------------------------------->>
// FindIndex questions 
// 🟦 BEGINNER QUESTIONS (Basic findIndex on numbers/strings)
const nums1 = [10, 22, 55, 65, 30, 99];
const gre = nums1.findIndex((f => f > 50));
console.log(gre);
const values_ = [3, 7, 9, 12, 15];
const val = values_.findIndex((v => v % 2 === 0));
console.log(val);
const names_ = ["Ali", "Bilal", "Abdullah", "Hamza"];
const n = names.findIndex((s => s.length > 5));
console.log(n);
// 🟩 INTERMEDIATE QUESTIONS (Objects + Conditions)
// << ------------------------------------------->>
const products_0 = [
    { id: 1, name: "Watch" },
    { id: 2, name: "Laptop" },
    { id: 3, name: "Shoes" },
    { id: 4, name: "Shirt" }
];
const pr = products_0.findIndex((p => p.id === 3));
console.log(pr);
const students_ = [
    { name: "Ali", score: 70 },
    { name: "Bilal", score: 85 },
    { name: "Hamza", score: 90 }
];
const stu_ = students.findIndex((s => s.score > 80));
console.log(stu_);
const selectedId_ = 102;
const products_00 = [
    { id: 101, name: "Perfume" },
    { id: 102, name: "Bag" },
    { id: 103, name: "Shoes" }
];
const pro_00 = products_00.findIndex((p => p.id === selectedId_));
console.log(pro_00);
// closures 
function init() {
    let name = "yasir";
    function display_name() {
        console.log(name);
    }
    name = "harry";
    return display_name;
}
let c = init();
c();
//# sourceMappingURL=app.js.map
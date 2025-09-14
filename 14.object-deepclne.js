let obj1 = {
  name: "Siva",
  skills: ["Angular", "NodeJS"]
};



// method -1 
// Shallow copy (using spread)
let obj2 = { ...obj1 };

obj2.name = "Kumar";      // ✅ independent
obj2.skills.push("React"); // ⚠️ modifies both obj1 and obj2

console.log(obj1);
// { name: "Siva", skills: ["Angular", "NodeJS", "React"] }
console.log(obj2);
// { name: "Kumar", skills: ["Angular", "NodeJS", "React"] }



// Deep copy using JSON
let obj2 = JSON.parse(JSON.stringify(obj1));

obj2.name = "Kumar";      
obj2.skills.push("React"); // ✅ only modifies obj2

console.log(obj1);
// { name: "Siva", skills: ["Angular", "NodeJS"] }
console.log(obj2);
// { name: "Kumar", skills: ["Angular", "NodeJS", "React"] }
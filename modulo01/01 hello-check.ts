console.log("Hello QA World");

const environnment:String= "QA";


console.log("Hello Automation " + environnment);
//string interpolation
console.log(`Hello Automation ${environnment}`);

let testRun: number = 0;
console.log(`Test ejecutando: ${testRun}`);

testRun = testRun + 3;

console.log(`Test ejecutando: ${testRun}`);

console.log(`Node: ${process.version}`)
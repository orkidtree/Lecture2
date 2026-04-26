const myName = "Orkid";

const greet = (name) => {
  return `Heyyy, ${name}! how you doing? It's ${myName} here.`;
};

const classmates = ["Meg", "Jules", "Rey"];

console.log(classmates.map(name => greet(name)));
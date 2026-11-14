const users = [
  { id: "user-1", name: "Іван", age: 25, isActive: true, balance: 3200 },
  { id: "user-2", name: "Олена", age: 30, isActive: false, balance: 5400 },
  { id: "user-3", name: "Андрій", age: 19, isActive: true, balance: 1200 },
  { id: "user-4", name: "Марія", age: 27, isActive: false, balance: 4100 },
  { id: "user-5", name: "Дмитро", age: 35, isActive: true, balance: 8900 },

  { id: "user-6", name: "Софія", age: 22, isActive: true, balance: 2700 },
  { id: "user-7", name: "Максим", age: 28, isActive: false, balance: 3600 },
  { id: "user-8", name: "Артем", age: 24, isActive: true, balance: 1500 },
  { id: "user-9", name: "Наталія", age: 31, isActive: true, balance: 6200 },
  { id: "user-10", name: "Владислав", age: 29, isActive: false, balance: 4800 },

  { id: "user-11", name: "Юлія", age: 26, isActive: true, balance: 3900 },
  { id: "user-12", name: "Олександр", age: 34, isActive: true, balance: 7100 },
  { id: "user-13", name: "Тетяна", age: 21, isActive: false, balance: 2300 },
  { id: "user-14", name: "Ігор", age: 37, isActive: true, balance: 9500 },
  { id: "user-15", name: "Катерина", age: 23, isActive: false, balance: 3100 },

  { id: "user-16", name: "Роман", age: 32, isActive: true, balance: 6700 },
  { id: "user-17", name: "Оксана", age: 28, isActive: true, balance: 4400 },
  { id: "user-18", name: "Богдан", age: 20, isActive: false, balance: 1800 },
  { id: "user-19", name: "Вікторія", age: 33, isActive: true, balance: 5200 },
  { id: "user-20", name: "Павло", age: 36, isActive: false, balance: 8000 },
];

// 1. отримати масив імен користувачів
const names = users.map((u) => u.name);
console.log('1. Імена:', names);

// 2. знайти користувача за id
const findById = (id) => users.find((u) => u.id === id);
console.log('2. user-7:', findById('user-7'));

// 3. перевірити чи всі користувачі активні
const allActive = users.every((u) => u.isActive);
console.log('3. Всі активні?', allActive); // false



// 4. знайти всіх користувачів старших за 25 років
const olderThan25 = users.filter((u) => u.age > 25);
console.log('4. Старші за 25:', olderThan25.map((u) => u.name));

// 5. збільшити баланс кожного користувача на 10%
for (let i = 0; i < users.length; i++) {
  users[i].balance = users[i].balance * 1.1;
}
console.log('5. Баланс +10%:', users.map((u) => `${u.name}: ${u.balance}`));

// 6. відсортувати користувачів за балансом (від більшого до меншого)
users.sort((a, b) => {
  if (a.balance > b.balance) return -1;
  if (a.balance < b.balance) return 1;
  return 0;
});
console.log('6. За балансом ↓:', users.map((u) => `${u.name}: ${u.balance}`));



// 7. знайти користувача з найбільшим балансом
let richest = users[0];
for (let i = 1; i < users.length; i++) {
  if (users[i].balance > richest.balance) {
    richest = users[i];
  }
}
console.log('7. Найбагатший:', richest.name, richest.balance);

// 8. порахувати загальний баланс всіх користувачів
let total = 0;
for (let i = 0; i < users.length; i++) {
  total = total + users[i].balance;
}
console.log('8. Загальний баланс:', total);

// 9. отримати тільки активних користувачів
const activeUsers = [];
for (let i = 0; i < users.length; i++) {
  if (users[i].isActive) {
    activeUsers.push(users[i]);
  }
}
console.log('9. Активні:', activeUsers.map((u) => u.name));

// 10. знайти всіх користувачів з балансом > 5000 і віком < 30
const richYoung = users.filter((u) => u.balance > 5000 && u.age < 30);
console.log('10. Баланс > 5000 і вік < 30:', richYoung.map((u) => `${u.name} (${u.age}, ${u.balance})`));


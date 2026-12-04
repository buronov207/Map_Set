// const products = [
//     { id: 1, name: "iPhone 15", category: "phone", price: 900, quantity: 5 },
//     { id: 2, name: "Samsung S24", category: "phone", price: 800, quantity: 3 },
//     { id: 3, name: "MacBook Air", category: "laptop", price: 1200, quantity: 2 },
//     { id: 4, name: "Lenovo ThinkPad", category: "laptop", price: 1000, quantity: 4 },
//     { id: 5, name: "AirPods", category: "accessory", price: 200, quantity: 10 }
// ];

// // 1. ID orqali Map yaratish
// const productMap = new Map();

// for (let product of products) {
//     productMap.set(product.id, product);
// }

// // 2. ID = 3 mahsulotni topish
// console.log(productMap.get(3));

// // 3. Category bo'yicha mahsulotlar soni
// const countMap = new Map();

// // 4. Category bo'yicha umumiy qiymat
// const priceMap = new Map();

// // 6. Category bo'yicha mahsulotlar
// const categoryMap = new Map();

// for (let product of products) {

//     let category = product.category;

//     // Mahsulotlar soni
//     if (countMap.has(category)) {
//         countMap.set(category, countMap.get(category) + 1);
//     } else {
//         countMap.set(category, 1);
//     }

//     // Umumiy qiymat
//     let total = product.price * product.quantity;

//     if (priceMap.has(category)) {
//         priceMap.set(category, priceMap.get(category) + total);
//     } else {
//         priceMap.set(category, total);
//     }

//     // Mahsulotlarni guruhlash
//     if (!categoryMap.has(category)) {
//         categoryMap.set(category, []);
//     }

//     categoryMap.get(category).push(product);
// }

// // 5. Eng katta qiymatli category
// let maxCategory = "";
// let maxPrice = 0;

// for (let [category, price] of priceMap) {
//     if (price > maxPrice) {
//         maxPrice = price;
//         maxCategory = category;
//     }
// }

// console.log("Mahsulotlar soni:", countMap);
// console.log("Umumiy qiymat:", priceMap);
// console.log("Eng katta category:", maxCategory);
// console.log("Category Map:", categoryMap);























// const students = [
//     { id: 1, name: "Ali", group: "A", score: 85 },
//     { id: 2, name: "Vali", group: "B", score: 72 },
//     { id: 3, name: "Hasan", group: "A", score: 95 },
//     { id: 4, name: "Husan", group: "B", score: 88 },
//     { id: 5, name: "Aziz", group: "A", score: 65 },
//     { id: 6, name: "Sardor", group: "B", score: 91 }
// ];

// // 1. Guruhlash
// const groupMap = new Map();

// // 2. ID orqali topish
// const studentMap = new Map();

// for (let student of students) {

//     studentMap.set(student.id, student);

//     if (!groupMap.has(student.group)) {
//         groupMap.set(student.group, []);
//     }

//     groupMap.get(student.group).push(student);
// }

// // 3. O'rtacha ball
// const averageMap = new Map();

// // 4. Eng yuqori ball olgan student
// const bestMap = new Map();

// for (let [group, list] of groupMap) {

//     let total = 0;
//     let best = list[0];

//     for (let student of list) {
//         total += student.score;

//         if (student.score > best.score) {
//             best = student;
//         }
//     }

//     averageMap.set(group, total / list.length);
//     bestMap.set(group, best);
// }

// // 5. O'rtacha bali yuqori guruh
// let maxGroup = "";
// let maxAverage = 0;

// for (let [group, average] of averageMap) {
//     if (average > maxAverage) {
//         maxAverage = average;
//         maxGroup = group;
//     }
// }

// console.log("Guruhlar:", groupMap);
// console.log("Student ID 3:", studentMap.get(3));
// console.log("O'rtacha ball:", averageMap);
// console.log("Eng yaxshi studentlar:", bestMap);
// console.log("Yuqori natijali guruh:", maxGroup);


























// const sales = [
//     { userId: 1, productId: 101, amount: 500 },
//     { userId: 2, productId: 102, amount: 300 },
//     { userId: 1, productId: 103, amount: 700 },
//     { userId: 3, productId: 101, amount: 200 },
//     { userId: 2, productId: 103, amount: 400 },
//     { userId: 1, productId: 101, amount: 600 }
// ];

// // User xarajatlari
// const userMap = new Map();

// // Product sotilish soni
// const productMap = new Map();

// // Ichma-ich Map
// const innerMap = new Map();

// for (let sale of sales) {

//     // User xarajati
//     if (!userMap.has(sale.userId)) {
//         userMap.set(sale.userId, 0);
//     }

//     userMap.set(
//         sale.userId,
//         userMap.get(sale.userId) + sale.amount
//     );

//     // Product soni
//     if (!productMap.has(sale.productId)) {
//         productMap.set(sale.productId, 0);
//     }

//     productMap.set(
//         sale.productId,
//         productMap.get(sale.productId) + 1
//     );

//     // Ichma-ich Map
//     if (!innerMap.has(sale.userId)) {
//         innerMap.set(sale.userId, new Map());
//     }

//     let userProducts = innerMap.get(sale.userId);

//     if (!userProducts.has(sale.productId)) {
//         userProducts.set(sale.productId, 0);
//     }

//     userProducts.set(
//         sale.productId,
//         userProducts.get(sale.productId) + sale.amount
//     );
// }

// // Eng ko'p pul sarflagan user
// let maxUser = 0;
// let maxAmount = 0;

// for (let [userId, amount] of userMap) {
//     if (amount > maxAmount) {
//         maxAmount = amount;
//         maxUser = userId;
//     }
// }

// // Eng ko'p sotilgan product
// let maxProduct = 0;
// let maxCount = 0;

// for (let [productId, count] of productMap) {
//     if (count > maxCount) {
//         maxCount = count;
//         maxProduct = productId;
//     }
// }

// console.log("User xarajatlari:", userMap);
// console.log("Eng ko'p sarflagan:", maxUser);
// console.log("Product sotilishi:", productMap);
// console.log("Eng ko'p sotilgan:", maxProduct);
// console.log("Ichma-ich Map:", innerMap);

























// const users = [
//     { id: 1, name: "Ali" },
//     { id: 2, name: "Vali" },
//     { id: 3, name: "Hasan" }
// ];

// const orders = [
//     { id: 101, userId: 1, amount: 500 },
//     { id: 102, userId: 2, amount: 300 },
//     { id: 103, userId: 1, amount: 700 },
//     { id: 104, userId: 3, amount: 200 },
//     { id: 105, userId: 1, amount: 100 }
// ];

// // 1. Userlarni Mapga joylash
// const userMap = new Map();

// for (let user of users) {
//     userMap.set(user.id, user);
// }

// // 2–5. Buyurtmalarni hisoblash
// const result = [];

// for (let user of users) {

//     let totalOrders = 0;
//     let totalAmount = 0;

//     for (let order of orders) {

//         if (order.userId === user.id) {
//             totalOrders++;
//             totalAmount += order.amount;
//         }
//     }

//     result.push({
//         id: user.id,
//         name: userMap.get(user.id).name,
//         totalOrders: totalOrders,
//         totalAmount: totalAmount
//     });
// }

// console.log(result);






















// const messages = [
//     { userId: 1, text: "Salom" },
//     { userId: 2, text: "Hi" },
//     { userId: 1, text: "Qalaysan?" },
//     { userId: 3, text: "Hello" },
//     { userId: 2, text: "Good" },
//     { userId: 1, text: "Yaxshi" }
// ];

// // 1. Xabarlarni guruhlash
// const messageMap = new Map();

// for (let message of messages) {

//     if (!messageMap.has(message.userId)) {
//         messageMap.set(message.userId, []);
//     }

//     messageMap.get(message.userId).push(message.text);
// }

// // 3. Eng ko'p xabar yuborgan user
// let maxUser = 0;
// let maxCount = 0;

// // 4. Kamida 2 ta xabar yuborganlar
// const activeUsers = [];

// // 5. User va xabarlar soni
// const result = [];

// for (let [userId, texts] of messageMap) {

//     if (texts.length > maxCount) {
//         maxCount = texts.length;
//         maxUser = userId;
//     }

//     if (texts.length >= 2) {
//         activeUsers.push(userId);
//     }

//     result.push({
//         userId: userId,
//         messageCount: texts.length
//     });
// }

// console.log("Xabarlar:", messageMap);
// console.log("Eng faol user:", maxUser);
// console.log("Kamida 2 ta xabar yuborganlar:", activeUsers);
// console.log("Natija:", result);
























// const groupA = ["Ali", "Vali", "Hasan", "Sardor", "Aziz"];
// const groupB = ["Vali", "Hasan", "Jasur", "Sardor", "Bekzod"];

// const setA = new Set(groupA);
// const setB = new Set(groupB);

// // 1. Ikkala guruhda ham bor studentlar
// const common = [];

// for (let student of setA) {
//     if (setB.has(student)) {
//         common.push(student);
//     }
// }

// // 2. Faqat A guruhida borlar
// const onlyA = [];

// for (let student of setA) {
//     if (!setB.has(student)) {
//         onlyA.push(student);
//     }
// }

// // 3. Faqat B guruhida borlar
// const onlyB = [];

// for (let student of setB) {
//     if (!setA.has(student)) {
//         onlyB.push(student);
//     }
// }

// // 4. Barcha takrorlanmagan studentlar
// const allStudents = new Set([...setA, ...setB]);

// console.log("Ikkala guruhda:", common);
// console.log("Faqat A guruhida:", onlyA);
// console.log("Faqat B guruhida:", onlyB);
// console.log("Barcha studentlar:", allStudents);






















// const text = "javascript";

// // Katta-kichik harflarni bir xil hisoblash
// const lowerText = text.toLowerCase();

// // 1. Takrorlanmagan belgilar
// const unique = new Set(lowerText);

// // 2. Unique belgilar soni
// console.log("Belgilar:", unique);
// console.log("Belgilar soni:", unique.size);

// // 3. Birinchi takrorlangan belgi
// const seen = new Set();

// let repeated = "";

// for (let char of lowerText) {

//     if (seen.has(char)) {
//         repeated = char;
//         break;
//     }

//     seen.add(char);
// }

// console.log("Birinchi takrorlangan belgi:", repeated);






















// const text1 = `
// javascript is a programming language
// and javascript is very popular
// `;

// const text2 = `
// typescript is a programming language
// and javascript can run in browser
// `;

// // 1. Matnlarni kichik harfga o'tkazish
// const words1 = text1.toLowerCase().trim().split(/\s+/);
// const words2 = text2.toLowerCase().trim().split(/\s+/);

// // Set yaratish
// const set1 = new Set(words1);
// const set2 = new Set(words2);

// // 2. Umumiy so'zlar
// const common = [];

// for (let word of set1) {
//     if (set2.has(word)) {
//         common.push(word);
//     }
// }

// // 3. Faqat birinchi matnda
// const onlyFirst = [];

// for (let word of set1) {
//     if (!set2.has(word)) {
//         onlyFirst.push(word);
//     }
// }

// // 4. Faqat ikkinchi matnda
// const onlySecond = [];

// for (let word of set2) {
//     if (!set1.has(word)) {
//         onlySecond.push(word);
//     }
// }

// console.log("1-matn:", set1);
// console.log("2-matn:", set2);
// console.log("Umumiy so'zlar:", common);
// console.log("Faqat 1-matnda:", onlyFirst);
// console.log("Faqat 2-matnda:", onlySecond);





















// const permissions = [
//     "read", "write", "read", "delete",
//     "update", "write", "read", "delete"
// ];

// const required = ["read", "write", "update"];

// // 1. Takroriy qiymatlarni olib tashlash
// const permissionSet = new Set(permissions);

// // 2. Kerakli permissionlarni tekshirish
// let allExist = true;

// const missing = [];

// for (let permission of required) {

//     if (!permissionSet.has(permission)) {
//         allExist = false;
//         missing.push(permission);
//     }
// }

// // 3. Natijalar
// console.log("Unique permissionlar:", permissionSet);
// console.log("Hammasi mavjudmi:", allExist);
// console.log("Yetishmayotganlari:", missing);






















// const visitors = [
//     101, 102, 103, 101, 104,
//     102, 105, 103, 106, 101
// ];

// // 1. Unique visitorlar
// const uniqueVisitors = new Set(visitors);

// // 2. Visitorlar soni
// console.log("Unique visitorlar:", uniqueVisitors);
// console.log("Jami:", uniqueVisitors.size);

// // 3. Har bir visitor necha marta kirganini hisoblash
// const visitMap = new Map();

// for (let id of visitors) {

//     if (visitMap.has(id)) {
//         visitMap.set(id, visitMap.get(id) + 1);
//     } else {
//         visitMap.set(id, 1);
//     }
// }

// // 4. Bir martadan ko'p kirganlar
// const moreThanOnce = [];

// // 5. Faqat bir marta kirganlar
// const onlyOnce = [];

// let maxVisitor = 0;
// let maxCount = 0;

// for (let [id, count] of visitMap) {

//     if (count > 1) {
//         moreThanOnce.push(id);
//     }

//     if (count === 1) {
//         onlyOnce.push(id);
//     }

//     // 6. Eng ko'p tashrif buyurgan
//     if (count > maxCount) {
//         maxCount = count;
//         maxVisitor = id;
//     }
// }

// console.log("Tashriflar soni:", visitMap);
// console.log("Bir martadan ko'p:", moreThanOnce);
// console.log("Faqat bir marta:", onlyOnce);
// console.log("Eng faol visitor:", maxVisitor);
// console.log("Tashriflar soni:", maxCount);

























// const lessons = [
//     { studentId: 1, courseId: 101, lessonId: 1 },
//     { studentId: 1, courseId: 101, lessonId: 2 },
//     { studentId: 1, courseId: 101, lessonId: 1 },
//     { studentId: 2, courseId: 101, lessonId: 1 },
//     { studentId: 2, courseId: 102, lessonId: 5 },
//     { studentId: 1, courseId: 102, lessonId: 5 }
// ];

// // Studentlar uchun Map
// const studentMap = new Map();

// for (let item of lessons) {

//     // Student mavjud bo'lmasa
//     if (!studentMap.has(item.studentId)) {
//         studentMap.set(item.studentId, new Map());
//     }

//     let courseMap = studentMap.get(item.studentId);

//     // Kurs mavjud bo'lmasa
//     if (!courseMap.has(item.courseId)) {
//         courseMap.set(item.courseId, new Set());
//     }

//     // Lessonni Setga qo'shish
//     courseMap.get(item.courseId).add(item.lessonId);
// }

// // Har bir studentning unique lessonlari
// const result = new Map();

// for (let [studentId, courses] of studentMap) {

//     let total = 0;

//     for (let [courseId, lessons] of courses) {
//         total += lessons.size;
//     }

//     result.set(studentId, total);
// }

// console.log("Student -> Course -> Lessons:", studentMap);
// console.log("Jami unique lessonlar:", result);


























// const commands = [
//     { userId: 1, command: "/start" },
//     { userId: 1, command: "/help" },
//     { userId: 1, command: "/start" },
//     { userId: 2, command: "/start" },
//     { userId: 2, command: "/stats" },
//     { userId: 2, command: "/stats" },
//     { userId: 3, command: "/help" }
// ];

// // User commandlarini saqlash
// const userMap = new Map();

// // Jami commandlar soni
// const countMap = new Map();

// for (let item of commands) {

//     // User mavjud bo'lmasa Set yaratamiz
//     if (!userMap.has(item.userId)) {
//         userMap.set(item.userId, new Set());
//     }

//     // Commandni Setga qo'shamiz
//     userMap.get(item.userId).add(item.command);

//     // Commandlar sonini hisoblaymiz
//     if (!countMap.has(item.userId)) {
//         countMap.set(item.userId, 0);
//     }

//     countMap.set(
//         item.userId,
//         countMap.get(item.userId) + 1
//     );
// }

// // Eng faol userni topish
// let maxCount = 0;

// for (let count of countMap.values()) {
//     if (count > maxCount) {
//         maxCount = count;
//     }
// }

// const activeUsers = [];

// for (let [userId, count] of countMap) {
//     if (count === maxCount) {
//         activeUsers.push(userId);
//     }
// }

// // Natijalar
// for (let [userId, commandSet] of userMap) {
//     console.log("User:", userId);
//     console.log("Unique commandlar:", commandSet);
//     console.log("Command turlari:", commandSet.size);
//     console.log("Jami commandlar:", countMap.get(userId));
// }

// console.log("Eng faol userlar:", activeUsers);


































// const purchases = [
//     { userId: 1, productId: 101, category: "phone", amount: 900 },
//     { userId: 1, productId: 102, category: "accessory", amount: 200 },
//     { userId: 1, productId: 101, category: "phone", amount: 900 },
//     { userId: 2, productId: 103, category: "laptop", amount: 1200 },
//     { userId: 2, productId: 104, category: "accessory", amount: 100 }
// ];

// // Unique productlar
// const productMap = new Map();

// // Jami xarajat
// const moneyMap = new Map();

// // Categorylar
// const categoryMap = new Map();

// for (let item of purchases) {

//     // 1. Unique productlar
//     if (!productMap.has(item.userId)) {
//         productMap.set(item.userId, new Set());
//     }

//     productMap.get(item.userId).add(item.productId);

//     // 2. Jami xarajat
//     if (!moneyMap.has(item.userId)) {
//         moneyMap.set(item.userId, 0);
//     }

//     moneyMap.set(
//         item.userId,
//         moneyMap.get(item.userId) + item.amount
//     );

//     // 3. Categorylar
//     if (!categoryMap.has(item.userId)) {
//         categoryMap.set(item.userId, new Set());
//     }

//     categoryMap.get(item.userId).add(item.category);
// }

// // 5. Eng ko'p pul sarflagan user
// let maxUser = 0;
// let maxMoney = 0;

// for (let [userId, money] of moneyMap) {

//     if (money > maxMoney) {
//         maxMoney = money;
//         maxUser = userId;
//     }
// }

// // 6. Natijalarni chiqarish
// for (let [userId, products] of productMap) {

//     console.log("User:", userId);

//     console.log("Unique productlar:", products);

//     console.log("Jami xarajat:", moneyMap.get(userId));

//     console.log("Categorylar:", categoryMap.get(userId));

//     console.log("Categorylar soni:", categoryMap.get(userId).size);

//     console.log("--------------------");
// }

// console.log("Eng ko'p pul sarflagan user:", maxUser);
// console.log("Sarflagan summasi:", maxMoney);
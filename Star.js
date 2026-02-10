//1. Print *
//  console.log("*");
//2. Print *****
// let star = "";
// for(i=0; i<=5; i++){
//     star+="*";
// }
// console.log(star);
//3. Print 5 row , and 5 Column of *
// let star ="";
// for(i=0;i<5;i++){
//     for(j=0;j<5;j++){
//         star+="*";
//     }
//   star+="\n"  
// }
// console.log(star);
//4. Print a perpendicular *
// let star ="";
// for(i=1;i<=5;i++){
//     for(j=1;j<=i;j++){
//         star+="*";
//     }
//     star+="\n"
// }
// console.log(star);
//5. Print a perpendicular * reverse
// let star = "";
// for (let i = 1; i <= 5; i++) {         
//   for (let j = 1; j <= 6-i; j++) {    
//     star += "*";
// }
//   star += "\n";                         
// }
// console.log(star);
//6. Print another * method
// let star = "";
// for (let i = 1; i <= 5; i++) {          
//   for (let j = 1; j <= 5; j++) {        
//     if (j >= 6 - i) {                   
//       star += "*";
//     } else {
//       star += " ";                      
//     }
//   }
//   star += "\n";                          
// }
// console.log(star);
//7. Print a inverted pyramid
//8. Print a Hollow Square
// let n = 5;
// let star = "";
// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= n; j++) {
//     if (i === 1 || i === n || j === 1 || j === n) {
//       star += "*";
//     } else {
//       star += " ";
//     }
//   }
//   star += "\n";
// }
// console.log(star);
//9.Print a Hollow Triangle
// let n = 5;
// let star = "";
// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= i; j++) {
//     if (j === 1 || j === i || i === n) {
//       star += "*";
//     } else {
//       star += " ";
//     }
//   }
//   star += "\n"; 
// }
// console.log(star);
//10.Print a Diamond Shape
// let n = 3; 
// let star = "";
// for (let i = 1; i <= n; i++) {
//   for (let space = i; space < n; space++) {
//     star += " ";
//   }
//   for (let j = 1; j <= 2 * i - 1; j++) {
//     star += "*";
//   }
//   star += "\n";
// }
// for (let i = n - 1; i >= 1; i--) {
//   for (let space = n; space > i; space--) {
//     star += " ";
//   }
//   for (let j = 1; j <= 2 * i - 1; j++) {
//     star += "*";
//   }
//   star += "\n";
// }
// console.log(star);





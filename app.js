// q1

// var a = 10;

// document.write("Result: " + "<br>")
// document.write("The value of a is: " + a + "<br><br>");
// document.write("------------------------------------" + "<br><br>" );


// var result = ++a;
//  document.write("The value of ++a is: " + result + "<br>");
//  document.write("Now the value of a is: " + a + "<br><br>");

// var result = a++;
//  document.write("The value of a++ is: " + result + "<br>");
//  document.write("Now the value of a is: " + a + "<br><br>");

//  var result = --a;
//  document.write("The value of --a is: " + result + "<br>");
//  document.write("Now the value of a is: " + a + "<br><br>");

//  var result = a--;
//  document.write("The value of a-- is: " + result + "<br>");
//  document.write("Now the value of a is: " + a + "<br>");



// q2


// var a = 2, b = 1;

// // Stage 1: --a
// var stage1 = --a;  // pre-decrement a
// document.write("Stage 1 (--a): <br>");
// document.write("a is  = " + a + "<br>");
// document.write("b is = " + b + "<br>");
// document.write("result = " + stage1 + "<br><br>");

// // Reset a and b for next stage
// a = 2;
// b = 1;

// // Stage 2: --a - --b
// var stage2 = --a - --b; // pre-decrement a and b
// document.write("Stage 2 (--a - --b): <br>");
// document.write("a is = " + a + "<br>");
// document.write("b is = " + b + "<br>");
// document.write("result = " + stage2 + "<br><br>");

// // Reset a and b for next stage
// a = 2;
// b = 1;

// // Stage 3: --a - --b + ++b
// var stage3 = --a - --b + ++b; // pre-decrement a, pre-decrement b, pre-increment b
// document.write("Stage 3 (--a - --b + ++b): <br>");
// document.write("a is = " + a + "<br>");
// document.write("b is = " + b + "<br>");
// document.write("result = " + stage3 + "<br><br>");

// // Stage 4: --a - --b + ++b + b--
// a = 2;
// b = 1;
// var result = --a - --b + ++b + b--; // full expression
// document.write("Stage 4 (--a - --b + ++b + b--): <br>");
// document.write("a is = " + a + "<br>");
// document.write("b is = " + b + "<br>");
// document.write("result = " + result + "<br><br>");


// Q3

// var userName =prompt("Type yor name");

// alert("Hello " + userName + "!" );


// q5

// var num =prompt("Type number");

// if(num === "" || num === null){
//     num = 5;
// }
// document.write("<h2>Multiplication Table of " + num + "</h2>");

// for(var i = 1; i <= 10;i++){
//     document.write(num + " x " + i +  " = " + (num * i)  + "<br>");
// }

// q6

// var sub1 = prompt("Enter your first subject name: ");
// var sub2 = prompt("Enter your 2nd subject name: ");
// var sub3 = prompt("Enter your third subject name: ");

// var totalMarks = 100;

// var obt1 = +prompt("Enter obtained marks for " + sub1);
// var obt2 = +prompt("Enter obtained marks for " + sub2);
// var obt3 = +prompt("Enter obtained marks for " + sub3);

// // Total obtained marks
// var obtainedMarks = obt1 + obt2 + obt3;

// // Grand total
// var grandTotal = totalMarks * 3;

// // Overall percentage
// var percentage = (obtainedMarks / grandTotal) * 100;

// // Per subject percentage (optional, but looks better)
// var perc1 = (obt1 / totalMarks) * 100;
// var perc2 = (obt2 / totalMarks) * 100;
// var perc3 = (obt3 / totalMarks) * 100;

// // Output
// document.write("<pre>"); // pre tag preserves spacing
// document.write("<h2>Subject    Total    Obtained    Percentage</h2>" + "<br><br>");
// document.write(sub1.padEnd(10) + totalMarks.toString().padEnd(8) + obt1.toString().padEnd(10) + perc1.toFixed(2) + "%\n");
// document.write(sub2.padEnd(10) + totalMarks.toString().padEnd(8) + obt2.toString().padEnd(10) + perc2.toFixed(2) + "%\n");
// document.write(sub3.padEnd(10) + totalMarks.toString().padEnd(8) + obt3.toString().padEnd(10) + perc3.toFixed(2) + "%\n\n");
// document.write("Total Marks: " + grandTotal + "<br>");
// document.write("Obtained Marks: " + obtainedMarks + "<br>");
// document.write("Overall Percentage: " + percentage + "%<br>");






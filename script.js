document.writeln(`<h2> Declare and initialize an empty multidimensional array.(Array of arrays) </h2>`)
var empty = []
for(i=0; i<3 ; i++){
    empty[i] = []

console.log(empty)
}
console.log("question 2")
document.writeln(`<h2> 2. Declare and initialize a multidimensional array
representing the following matrix:</h2> `)
var matrix =[
    [2 , 6 , 7],[6 , 5 , 4],[7, 8, 9]
]
for(i=0 ; i< matrix.length; i++){
    document.writeln(`[${matrix[i]}]  <br>`)
    console.log(matrix[i])


}
document.writeln(`<h2> 3. Write a program to print numeric counting from 1 to 10.</h2>`)
for(var i =1;i<=10; i++){
    document.writeln(i , "<br>")
}

document.writeln(`<h4> Write a program to print multiplication table of anynumber using for loop. Table number & length should be
taken as an input from user.</h4>`)
var usertable = +prompt("Which table you print?")
var tableLenght = +prompt("what is lenght of table")
for(var i=1; i<= tableLenght; i++){
     document.writeln(usertable , "X " , i ,"=", usertable * i ,"<br>")
}


document.writeln(`<h2> 5. Write a program to print items of the following array
using for loop:
fruits = [“apple”, “banana”, “mango”, “orange”,
“strawberry”]</h2> `)
var fruits =['apple' , 'mango' , 'banana' , 'orange' , 'peach']
for(i =0; i<fruits.length; i++){
 document.writeln(i ," index is " , fruits[i] , "<br>")
}

document.writeln(`<h2> 6. Generate the following series in your browser. See
example output. </h2>`)
document.writeln(`<h4> a. Counting: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15 </h4>`)
for(var i = 1; i<=15; i++ ){
    document.writeln(i)
}
document.writeln(`<h4> b. Reverse counting: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 </h4>`)
for(var i=10; i>0; i--){
    document.writeln(i)
}
document.writeln(`<h4> c. Even: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 </h4>`)
for(var i=0; i<=20; i++){
    if(i % 2 == 0){
     document.writeln(i)
}   
    }
    
    document.writeln(`<h4> d. Odd: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19 </h4>`)
    for(var i=1; i<=20; i++){
        if(i %2 !== 0){
            document.writeln(i)

        }
    }
    document.writeln(`<h4>e. Series: 2k, 4k, 6k, 8k, 10k, 12k, 14k, 16k, 18k, 20k </h4>`)
    for(i=2; i<=20; i++){
        if(i % 2 == 0){
            document.writeln(i , "k")
        }
    }
document.writeln(`<h2> A = [“cake”, “apple pie”, “cookie”, “chips”, “patties”]
Write a program to enable “search by user input” in an
array. </h2>`)
document.writeln(`<h4>After searching, prompt the user whether the given item is
found in the list or not. Example:</h4>`)
var foods =['icecream', 'cake', 'biscuit' , 'juices' , 'jam' , 'choclates' , 'donut']
 var flag =false
 var useritems = prompt("which item you want?")
for(i =0; i< foods.length; i++){
     if(useritems == foods[i]){
  var  flag =true
        break;
    }
}
if(flag){
    document.writeln ( foods[i]," is avalible at index " , i , " in the cart ")
}
else document.writeln(" Sorry! your item is not in the cart ")
document.writeln(`<h2> 8. Write a program to identify the largest number in the
given array. </h2>`)
var num =[12, 5, 87, 90, 55, 45, 98]
document.writeln(`[${num} ] <br>`)
var large = num[0]
for(i=0; i< num.length; i++){
    if(num[i] > large){
        large = num[i]
    }
}
document.writeln(large)


document.writeln(`<h2> 8. Write a program to identify the smallest number in the
given array. </h2>`)
var smallest = [50,9, 80, 76, 54, 13, 4]
document.writeln(`[ ${smallest}] <br>`)
var smallerNo = smallest[0]
for(var i=1; i<smallest.length; i++){
    if(smallest[i] < smallerNo){
        smallerNo = smallest[i]
        
    }
}
 document.writeln(smallerNo)


 document.writeln(`<h2>Write a program to print multiples of 5 ranging 1 to
100. </h2>`)
for(var i=1;i<=100; i++){
    if(i % 5 ==0){
        document.writeln(i)
    }
}





























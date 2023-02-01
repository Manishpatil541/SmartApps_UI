// // $$$$$$$$$ print 1 to 100 number and multiple of 3 = fizz, multiple of 5 == buzz,multiple of 15 == Fizzbuzz


// for (var i = 1; i < 101; i++) {
//     if (i % 15 == 0) console.log("FizzBuzz");
//     else if (i % 3 == 0) console.log("Fizz");
//     else if (i % 5 == 0) console.log("Buzz");
//     else console.log(i);
// }

// // -----------------------------%%%%%%%%%%%%%--------------------------------------------

// //  $$$$$$$    seconde largest Number in a array  $$$$$$$

// function SecondLargestNum(arr){
//     let first = 1 , second = 1;

//     for(let i = 0; i <= arr.length; i++){
//         if(arr[i] > first){
//             second = first;
//             first = arr[i];
//         }
//         else if( arr[i] > second && arr[i] != first){
//             second = arr[i];
//         }
//     }
//     console.log(second);
// }
// let arr = [12,13,14,15,16]
// SecondLargestNum(arr);

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ check for palindrom  $$$$$$$


// // checkPalindrom = (string) => {

// //     if (string == string.split("").reverse().join("")) {

// //         console.log("Palindrom")
// //     } else {
// //         console.log("Not a Palindrom")
// //     }

// // }

// // checkPalindrom("")


// // checkPalindrom = () => {
// //     let person = prompt("Please enter your name", "Harry Potter");
// //     if (person == person.split("").reverse().join("")) {
// //         console.log("Palindrom")

// //     } else {
// //         console.log("Not a Palindrom")
// //   }
// // }

// // checkPalindrom()


// // ************ in console ************

// // let person = prompt("Please inter string");
// // checkPalindrom = () => {
// //     if (person == person.split("").reverse().join("")) {
// //         console.log("Palindrom")

// //     } else {
// //         console.log("Not a Palindrom")
// //   }
// // }

// // checkPalindrom()

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------


// // $$$$$$$$ Count The number of occurenses of element in a array  $$$$$$$


// // function CountNum(array){

// // let count = {};

// // for (let element of array){
// //     if(count[element]){
// //      count[element] += 1;

// //     }else {
// //         count[element] = 1;
// //     }
// // }
// // console.log(count)
// // }
// // let arr = ['a','b','a','a','a','c','d','a',]
// //  CountNum(arr)

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find the number is prime or not  $$$$$$$


// function primeNum(num) {
//     for (var i = 2; i < num; i++) { 
//       if(num % i === 0) return false; 
//     }
//     return num > 1; 
//   }

//   console.log(primeNum(5));
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------


// // function primeNo(num) {
// //     let count = {};
// //     if (num == 2)
// //         return true;
// //     for (i = 2; i < Math.sqrt(num); i++) {
// //         if (num % i == 0)
// //             return false;
// //     }
// //     return true;
// // }
// // console.log(primeNo(8))


// // function primeNo(num) {
// //     let count = {};
// //     if (num == 2)
// //     return count[num];
// //     for (i = 2; i < Math.sqrt(num); 101) {
// //         if (num % i == 0)
// //             return false;
// //     }
// //     return count[num];
// // }
// // console.log(primeNo())
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Print fibonocci Number  $$$$$$$

// function getFibonacci(n) {
//    let array = [0, 1]
//   for ( i = 1; i < n; i++)
//     array.push(array[i] + array[i - 1])

//   return array
// }

// console.log( getFibonacci(10))


// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // function fun(n) {
// //     // console.log(n)
// //     if (n <= 1) {
// //       return n;
// //     } else {
// //       return  fun(n - 1) +  fun(n - 2);

// //     }
// //   }

// //   console.log(fun(5))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Remove dublicate value from array  $$$$$$$


// // function removeDublicate(arr){

// //     let uniqueArr = [];

// //     for(let i of arr) {
// //         if(uniqueArr.indexOf(i) === -1) {
// //             uniqueArr.push(i);
// //         }
// //     }
// //     console.log(uniqueArr);
// // }

// // let array = [1, 2, 3, 2, 3];

// // removeDublicate(array);
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Converting array to Object  $$$$$$$

// // let array = ['John', 'Nick', 'Sam', 'Jack'];

// // let object = Object.assign({}, array);

// // console.log(object);


// // -----------------------------------------------------

// // let array = ['John', 'Nick', 'Sam', 'Jack', 'Sunil'];

// // let object = {...array};

// // console.log(object);


// // -----------------------------------------------------

// // let array = ['John', 'Nick', 'Sam', 'Jack'];

// // let object = {};

// // for (let i = 0; i < array.length; i++) {
// //     object[i] = array[i];
// // }

// // console.log(object);

// // -----------------------------------------------------

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Check if the number is  Armstrong number or not   $$$$$$$

// // function armstrong(num) {

// //     var number = num.toString().split('')
// //     var realDigits = num
// //     var a = 0

// //     for (let i = 0; i < number.length; i++){
// //       number[i] = Math.pow(number[i], number.length)
// //       a += number[i]
// //     }

// //     if (a == realDigits) {
// //       console.log("Number is armstrong")
// //     } else if (a != realDigits) {
// //       console.log("Number is not armstrong")
// //     }
// //   }

// //   armstrong(371)

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Check leap year   $$$$$$$

// // function checkLeapYear(year) {

// //     if ((0 == year % 4) && (0 != year % 100) || (0 == year % 400)) {

// //         console.log('It is a leap year');
// //     } else {
// //         console.log('It is not a leap year');
// //     }
// // }
// // checkLeapYear(2000);


// // console.log(string.replace(/\d/g,''));
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Extract Number from string   $$$$$$$


// // let getNumbers = (string) => {

// //     let array = []
// //     (string.replace(/[^0-9]/g, ''));
// //     string[i]= array[i]

// // }
// // console.log(getNumbers("12 sddfdh fgfd 3434"));
// // ------------------------------------------------------------------------------
// // let string = "tional"; 
// // function printFirstRepeat(str){ 
// //     let output= {}; 
// //     for (let char of str) { 
// //         char = char.toLowerCase(); 
// //         output[char] = ++output[char] || 1; 
// //         if(output[char] > 1) return char; 
// //     } 

// //     return "Not Found" 
// // } 

// // console.log(printFirstRepeat(string));
// // -----------------------------------------------------------------------------------
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------
// // $$$$$$$$ find the first repeated character in a string, if not return -1   $$$$$$$


// // function repeatingCharacter(string) {
// //     for (let i = 0; i < string.length; i++) {
// //       if (string.indexOf(string.charAt(i)) !== string.lastIndexOf(string.charAt(i))) {
// //         return string.charAt(i)
// //       }
// //     }
// //     return '-1'
// //   }
// // let string = "gdmj"
// //  console.log(repeatingCharacter(string))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------
// // $$$$$$$$ Check if two strings are anagram or not   $$$$$$$

// // function checkAnagram(a, b) {

// //     let string1 = a.split('').sort().join('');
// //     let string2 = b.split('').sort().join('');
// //     if(string1 === string2){
// //        console.log("True");
// //     } else {
// //        console.log("False");
// //     }
// //  }

// //  checkAnagram("@indi23an1","n123@idani")


// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // function factorial(n){
// //     let answer = 1;
// //     if (n == 0 || n == 1){
// //       return answer;
// //     }else{
// //       for(let i = n; i >= 1; i--){
// //         answer = answer * i;
// //       }
// //       return answer;
// //     }  
// //   }
// //   let n = -1;
// //   answer = factorial(n)
// //   console.log(answer);
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------


// // $$$$$$$$ factorial of number  $$$$$$$


// // function facto(num)
// // {
// //     if(num < 0)
// //      return "negative Number";
// //     let factorial = 1;
// //     for(let n=num; n>1; n--)
// //       factorial = factorial * n;
// //     return factorial ;
// //  }

// // console.log(facto(6))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Print Pyramid  $$$$$$$


// function pyramid(size) {
//     let num = "";
//     for (let i = 1; i <= size; i++) {
//         num = num + i
//         console.log(num);
//     }
// }
// (pyramid(4))


// function pyramid(n) {

//     for(let i=1; i<= n; i++){

//       let space = ' '.repeat(n-i);
//       let str = '*'. repeat(i*2 -1)

//       console.log(space + str + space);

//     }
//     for(let i=1; i<n; i++){

//         let str = '*'.repeat((n-i)*2 -1)
//         let space = ' '.repeat(i);
//         console.log(space + str + space);
//     }
//   }
//   pyramid(3);
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find the perfect  $$$$$$$

// // function findPerfect(n) {

// //             var sum = 0;
// //             for (var i = 0; i < n; i++) {
// //                 if (n % i == 0) {
// //                     sum = sum + i;
// //                 }
// //             }
// //             if (sum == n)
// //                 console.log("The number is perfect ");
// //             else
// //                 console.log("The number is not perfect");
// //         }  findPerfect(496)

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------
// // 
// // $$$$$$$$ input a2b3c4 to aabbbcccc  $$$$$$$

// // let d;
// // let str = "a2b3c4"
// // let output = ""

// // for(i of str){
// //   if(i.match(/[a-z]/)){
// //     x=i;
// //   }else{
// //     d = parseInt(i)
// //   output += (x.repeat(d))
// //   }
// // }
// // console.log(output)


// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ string compression  $$$$$$$

// // function compress(str){
// //     let result = ""

// //     for (let i= 0; i< str.length; i++){
// //     let letter = str[i];
// //     let count = 1;
// //     while(str[i+1] === letter){
// //      count ++;
// //      i++
// //     }
// //     result += letter + count;
// //     }
// //     return result
// //    }
// //   console.log(compress("abbcccc"))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------


// // function compress(str){
// //  let result = ""
// //  let count = 0;

// //  for (let i= 0; i< str.length; i++){
// //  count++
// //  if(str[i] != str[i+1]){
// //     result = result+ str[i] + count;
// //     count = 0;
// //  }
// //  }
// //   console.log(result)
// // }
// // compress("aaabbbcccc")

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ sorting object  $$$$$$$


// // const nums = [{name: 'Sam', age:24},{name: 'John', age:26}, {name: 'Jack', age:28}];

// // function compare(a, b) {
// //     if (a.age > b.age){
// //      return 1;
// //      }else if (b.age > a.age){
// //      return -1;
// //      }
// //     return 0;
// // }
// // console.log(nums.sort(compare));

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // const array = [
// //     { name: 'Sam', age: 24 },
// //     { name: 'John', age: 26 },
// //     { name: 'Jack', age: 28 },
// //     { name: 'Jacky', age: 18 },

// // ];
// // const len = array.length;

// // for (let i = 0; i < len; i++) {
// //     for (let j = i + 1; j < len; j++) {
// //         if (array[i].age > array[j].age) {
// //             let object = array[i];
// //             array[i] = array[j];
// //             array[j] = object;
// //         }
// //     }
// // }
// // console.log(array);
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ power of a number without using pow  $$$$$$$

// // function pow(num, power) {
// //     if (power === 0)
// //         return 1
// //     let p = 1;
// //     for (let i = 0; i < power; i++) {

// //         p = p * num;
// //     }
// //     return p;
// // }

// // console.log(pow(5, 2))
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find the count of vowels in a string  $$$$$$$

// // function count(string){
// //     let vowelsCount = 0
// //     const vowels = ["a","e","i","o","u"]

// //     for(let character of string){
// //         if(vowels.includes(character.toLowerCase())){
// //             vowelsCount ++
// //         }
// //     }
// //     return vowelsCount
// //     }
// //     console.log(count("AEIOU"))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // function duplicateItem(arr) {
// //     let itemCountObj = {};
// //      let maxItem = []
// //      for (let i = 0; i < arr.length; i++) {
// //        const item = arr[i];
// //        itemCountObj[item] = itemCountObj[item] + 1 || 1;
// //        if (itemCountObj[item] >= 2) {
// //          maxItem.push(item);
// //        }
// //      }
// //      return maxItem;
// //    }
// //    console.log(duplicateItem([1, 2, 3, 2, 4, 5, 5, 6]))


// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find duplicate elements in array $$$$$$$

// // const numbers = [1, 2, 3, 2, 4, 2, 5, 5, 5, 6];

// // const duplicates = numbers.filter((item, index) => index !== numbers.indexOf(item));

// // console.log(duplicates);

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ LCM of two number $$$$$$$

// // function lcm(n1, n2) {
// //     let largeNo = Math.max(n1, n2);

// //     for (let i = 1; i<= n1*n2; i++) {
// //         if (i % n1 == 0 && i % n2 == 0) {
// //             return i
// //         }
// //     }
// // }
// // console.log(lcm(3, 15))
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // function lcm(n1, n2) {
// //     let largeNo = Math.max(n1, n2);

// // while (true) {
// //     if (largeNo % n1 == 0 && largeNo % n2 == 0) {
// //         console.log(largeNo);
// //         break;
// //     }
// //     largeNo++;
// // }
// // }

// // console.log(lcm(3,15))


// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------


// // $$$$$$$$ max and min number of a array $$$$$$$

// // function findMaxMin(arr){
// //   let min = arr[0];
// //   let max = arr[0];
// //   let i = arr.length;

// //   while(i--){
// //     min = arr[i]< min ? arr[i] : min;
// //     max = arr[i]> max ? arr[i] : max;
// //   }
// //  return {min, max};
// // }

// // console.log(findMaxMin([-1,0,1,2,3,4,5,6,7]))
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // function removeDublicate(str){

// //     return str.split("")
// //   .filter(function (item, pos, self)
// //    {

// //         return self.indexof(item) == pos;
// //     }
// //     ).join("");
// // }
// // console.log(removeDublicate("malayalam"))


// // function removeDuplicate(string)
// // {
// //    return string.split('')
// //     .filter(function(item, pos, self)
// //     {
// //       return self.indexOf(item) == pos;
// //     }
// //    ).join('');
// // }

// // console.log(removeDuplicate("geeksforgeeks"));
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ reverse object $$$$$$$

// // const object = {
// //   1: 'amar',
// //   2: 'akbar',
// //   3: 'anthany',
// // };

// // const reversedKeys = Object.keys(object).reverse();

// // reversedKeys.forEach(key => {
// //   console.log(`${key} : ${object[key]}`); 
// // })

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find longest substring without repeating characters $$$$$$$

// // function lengthOfSubstring(str) {
// //     let string = "";
// //     for (let i = 0; i < str.length; i++) {
// //         if (string.includes(str[i]) === false) {
// //             string += str[i];
// //         }
// //     }
// //     return string.length;
// // }

// // console.log(lengthOfSubstring("xyzzyxa"));
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find the missing number in a array  $$$$$$$


// // const MissingNumber = (array) => {

// //     let missingNumber = []

// //     let maxNum = Math.max(...array)
// //     let minNum = Math.min(...array)

// //     for(let i=minNum; i<= maxNum; i++) {

// //       if(array.indexOf(i) == -1) { 
// //         missingNumber.push(i); 
// //       }
// //     }
// //     return missingNumber;

// //   }

// //  console.log(MissingNumber([1,5,10]));

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------
// // $$$$$$$$ Reverse comma seperated string  $$$$$$$


// // let Str = "Apples,Oranges,Bananas";
// // function reverseStr() {
// //     let splitStr = Str.split(",");

// //     splitStr.reverse();

// //     let reverseStr = splitStr.join(",");
// //     console.log(reverseStr);
// // }

// // reverseStr(Str);

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // function reverseArray() {
// //     let arr = "Aaa,Bbb,Ccc"
// //        let splitStr = arr.split(",");

// //        let newArr = [];

// //        for ( let i = splitStr.length - 1; i >= 0; i--) {
// //            newArr.push(splitStr[i]);
// //        }
// //        return newArr;
// //    }
// //    console.log(reverseArray().join(","));

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Check the occurrence of each charector in a string $$$$$$$

// // function countChar(str) {

// //     let counts = {};

// //     for (const s of str) {

// //       if (counts[s]) {
// //         counts[s]++

// //       } else {

// //         counts[s] = 1
// //       }
// //     }
// //     return counts;
// //   }

// //   console.log(countChar("string"))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find commom letters between two strings $$$$$$$


// // function commonLetters(string1, string2) {

// //   let duplicateLetter = "";

// //   for (let i = 0; i < string1.length; i ++) {

// //     if (duplicateLetter.indexOf(string1[i]) === -1) {

// //       if (string2.indexOf(string1[i]) !== -1) {

// //         duplicateLetter += string1[i];
// //       }
// //     }
// //   }
// //   return duplicateLetter;
// // };

// // console.log(commonLetters("smartweb", "smart"));
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ find even numbers in a array $$$$$$$

// // function evenNumbers(a){

// //   var arrray = [];

// //   for (let i=0; i<a.length; i++){

// //     if (a[i] % 2 === 0){
// //       arrray.push(a[i]);
// //     }
// //   }
// // return arrray;
// // }
// // console.log(evenNumbers([1,2,3,4,5,6]));

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // let array = [1,2,3,4];

// // let evenNumber = array.filter(ele => ele % 2 == 0)

// // console.log(evenNumber)

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Print the cube of array of elements $$$$$$$

// // let arr = [1,2,3];
// // arr.forEach((element, index, array) => {
// //     array[index] = element* element* element;
// // });
// // console.log(arr);

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // function cube(arr) {

// //     cubeArray = [];


// //       for (let i=0; i < arr.length; i++) {
// //         cubeArray.push(arr[i] * arr[i]* arr[i]);
// //     } 

// //     return cubeArray;     
// // }
// // console.log(cube(2))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Print avg of elements of array $$$$$$$

// // function average(arr){

// //     let len = arr.length;
// //     let sum = 0;

// //     for(let i = 0; i < len; i++)
// //     {
// //         sum += arr[i];
// //     }

// //     return sum / len;
// // }

// // let arr = [1, 3, 9, 15, 90];
// // console.log(average(arr));
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // let arry = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// // function average(array) {
// //     var sum = 0;
// //     var len = 0;

// //     array.forEach(function(item, index) {
// //         sum += item;
// //         len++;
// //     });
// // x
// //     return sum / len;
// // }

// // console.log(average(arry));
// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------


// // var str = "Visit Microsoft!";
// // var res = str.replace(/\s+/g, "");
// // console.log(res);

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------

// // $$$$$$$$ Remove spaces from a given string $$$$$$$


// // let str = 'software development life cycle'


// // console.log(str.split(''))

// // -----------------------------%%%%%%%%%%%%%----------------------------------------------------



// function getFibonacci(n) {
//    let array = [0, 1]
//   for ( i = 1; i < n; i++)
//     array.push(array[i] + array[i - 1])

//   return array
// }

// console.log( getFibonacci(5))


// // function merge(a, b) {
// //      let i,
// //         len = Math.min(a.length, b.length),

// //         outputString = '';

// //     for( i = 0; i < len; i++) {
// //         outputString += a[i] + b[i];
// //     }
// //     return outputString 
// // }

// // console.log(merge('112358', 'abcdef'));
// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------


// // let arr1 = [1, 2, 3, 10, 11];
// // var arr2 = [1, 2, 5, 6, 11];


// // function Mergearray(arr1, arr2)
// // {
// //     let array = [];
   
// //     for(let num of arr1)
// //     {
// //         if (!arr2.includes(num))
// //         {
// //             array.push(num);
// //         }
// //     }
   
// //     for(let num of arr2)
// //     {
// //         if (!arr1.includes(num))
// //         {
// //             array.push(num);
// //         }
// //     }
   
// //     return array;
// // }

// // console.log(Mergearray(arr1, arr2))

// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------

// // function positiveNumber(arr)
// // {
    
// //     let array = [];
   
// //     for(let number of arr)
// //     {
// //         if (number >= 0)
// //         {
// //             array.push(number);
// //         }
// //     }
   
// //     return array;
// // }


// // let arr = [-1, 2, -3, 4, 10, 21, -13, -30];

// // console.log(positiveNumber(arr));


// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------



// // function printDict(n){
// //     let d = {};
// //   for(let i=0; i<=n; i++ ){
     
// //     d[i] = i*i
// //   }
// //   return d
// // }
// // console.log(printDict(4))
// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------


// function printNumber() {

// let d = []
// for(let i=1000; i<=3000; i++){

//   let sum = 0
//   for(let j=0; j< i.length; j++){

//     sum = sum + Number(numString.charAt(j));
//   }
//   if(sum% 2 === 0 ) {

//     console.log(i)
//   }
// }
// return d

// }
// (printNumber())

// function checkEven(n)
// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------



// function printArray( arr) {

// let array = []
// let position = 3 - 1
// let index = 0

//     let arraylen = arr.length  

//     while (arraylen > 0){
//         index = (position + index) % arraylen
//         arraylen -= 1
//         array.push(arr[index])
//     }
//    return array

// }

// let arr = [1,2,3,4,5,6,7,8,9]

// console.log(printArray(arr ))
// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------

// // $$$$$$$$ Most repeated character in a string  $$$$$$$


//  function mostRepeated (str) {
//     let max = 0,

//         maxChar = '';

//      str.split('').forEach(function(char){

//        if(str.split(char).length > max) {

//            max = str.split(char).length;

//            maxChar = char;
//         }
//      });
//      return maxChar;
//    };
//    let str = "hsjhkakkjjk"
//    console.log(mostRepeated(str))



// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------

// // $$$$$$$$ product of two arrays  $$$$$$$

    // let arrProd = arr1.length > arr2.length ? arr1 : arr2; to get minimum of two


// function findProd(arr1, arr2) {

//     let arrProd = arr1.length > arr2.length ? arr1 : arr2;

//     for(let i=0; i < Math.min(arr1.length, arr2.length); i++){
        
//        arrProd[i] = arr1[i] * arr2[i]; 
//     }
//     return arrProd;
//   }
//   let arr1 = [1,2,3,4,5];
//   let arr2 = [1,2,3,4,5,6];
  
//   console.log(findProd(arr1,arr2));

// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------

// // $$$$$$$$ return the longest string  $$$$$$$


// function longestString(arr) {

//     var longest = ''; 

//     for (var i = 0; i < arr.length; i++) { 

//         if (arr[i].length > longest.length) { 

//             longest = arr[i]; 
//         }
//     }
//     return longest; 
// }

// console.log(longestString(["dhfh","hghg","hghghhg"]))

// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------

// // $$$$$$$$ find the pair with a given number in a array  $$$$$$$


// const findNumbers = ((arr, value) => {

//     let result = [];

//     for(let i= 0; i< arr.length; i++) {
//         if(arr[i] > value) {
//             continue;
//         }

//         if(arr.includes(value-arr[i])) {

//             result.push(arr[i]);

//             result.push(value-arr[i]);

//             break;;
//         }   
//     }
//       return result;
//     });

//     let arr = [10,20,30,40,50,60,70];

//     let value = 120;
  
//     console.log(findNumbers(arr, value));

// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------


// // $$$$$$$$ find if the given number is happy or not  $$$$$$$

// const squareSumRecursively = (n, res = 0) => {
//     if(n){
//        return squareSumRecursively(Math.floor(n/10), res+Math.pow((n%10),2));
//     };
//     return res;
//  };
//  const isHappy = (num, map = {}) => {
//     if(num !== 1){
//        if(map[num]){
//           return false;
//        }
//        map[num] = 1;
//        return isHappy(squareSumRecursively(num), map);
//     };
//     return true;
//  }

//  console.log(isHappy(13));
// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------

// function HappyNum(n) {
//     const next = (n) => {
//       let sum = 0;
//       for (const digit of `${n}`) {
//         sum += (+digit) ** 2;
//       }
//       return sum;
//     };
//     while (n !== 1 && n !== 4)
//      n = next(n);
//     return n === 1;
//   }
  
//   console.log(HappyNum(13));
// // ---------------------------------------------------------------------------%%%%%%%%%%%%%-------------------------------------------------------------------------------------------------------------------------------------

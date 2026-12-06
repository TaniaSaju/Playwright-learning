/*
homework
1. write a code to check given number is palindrom
2. write a code to check 153 is an armstrong number
 sum=sum+rem*rem*rem;
 
*/

/* 1. write a code to check given number is palindrom*/


let org =8668, num = 8668;
console.log("Original number",org);
let rev=0, rem= 0;

while (num>0)
{
rem = num%10
num = Math.floor(num/10);
rev = rev*10+rem;
}

console.log("Reverse number", rev);

if (org === rev)
{
    console.log(`${org} is a palindrome`);
    
}
else
    {
    console.log(`${org} is not a palindrome`);
    
}


/*2. write a code to check 153 is an armstrong number*/
let rem1 =0, sum1= 0;
let org1 = 153, num1 = 153;
console.log("Original number",org1);
while(num1>0)
{
    rem1 = num1%10;
    num1= Math.floor(num1/10);
    sum1 = sum1 + (rem1*rem1*rem1);
}
if( org1 === sum1)
{
    console.log(`${org1} is an Armstong Number`);

}
else{
    console.log(`${org1} is not an Armstong Number`);
}
   
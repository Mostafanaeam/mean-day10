const x = 10;
console.log(x);
// ////////////////////
var nam = "mostafa" //!string
nam = "mostafa"
console.log(nam)
var str:string
str = "amir"
var num:number = 50
num = 44
var arr = ['a','b','c']
// arr = [10,50]
var arr2:(string|number)
// arr2 = ['mostafa',10,20]
// !any
var an:any=10
an="ahmed"
an=true
var arr4:any[]
arr4=['mostafa',99]
arr4=[9,4,5,6]
// !object
var user={
    id:"6",
    name:"ali",
    age: 55
}
user.name="ahmed" //reasign
// !functions
function add(a:number,b:number,c:number):number{
    return a+b+c;
}
console.log(add(10,20,30))
///overloading///
///function signature///
function display(x:number,y:string):void
function display(a:string,b:boolean):number
function display(z:string):boolean
///implementation///
function (x:number|string,y?:boolean|string):void|number|boolean{
if(x){
    console.log(x)
}else{
    console.log("you must enter first numer")
}
}
console.log(10,"mostafa")
///type aliases///
type t={id:string,name:string}
function displayMessage(obj:t,num:50){
    console.log(obj.name,num)
}
displayMessage({id:"40",name:"mostafa"},50)
type strNum=number|string
var z:strNum
///generics///
function submit<s,t>(x:s,y:t){
    console.log(x,y)
}
submit <string,number>("heba",10)
///enum///
enum deps{ai=1,cs=2,is=3}
var factulty =[
    {name: "ali" ,department: deps.ai},
    {name: "mostafa" ,department: deps.cs},
    {name: "amir" ,department: deps.is}
]
console.log(factulty)
///abstract///
class invoice{
    // puplic client: string;
    // private amount: string;
    // readonly details: string;
    // constructor(c: string, d:string,a:string){
    //     this.client = c;
    //     this.details = d;
    //     this.amount = a;
    // }
    
}

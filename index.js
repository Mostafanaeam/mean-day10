var x = 10;
console.log(x);
// ////////////////////
var nam = "mostafa"; //!string
nam = "mostafa";
console.log(nam);
var str;
str = "amir";
var num = 50;
num = 44;
var arr = ['a', 'b', 'c'];
// arr = [10,50]
var arr2;
// arr2 = ['mostafa',10,20]
// !any
var an = 10;
an = "ahmed";
an = true;
var arr4;
arr4 = ['mostafa', 99];
arr4 = [9, 4, 5, 6];
// !object
var user = {
    id: "6",
    name: "ali",
    age: 55
};
user.name = "ahmed"; //reasign
// !functions
function add(a, b, c) {
    return a + b + c;
}
console.log(add(10, 20, 30));
///implementation///
function (x, y) {
    if (x) {
        console.log(x);
    }
    else {
        console.log("you must enter first numer");
    }
}
console.log(10, "mostafa");
function displayMessage(obj, num) {
    console.log(obj.name, num);
}
displayMessage({ id: "40", name: "mostafa" }, 50);
var z;
///generics///
function submit(x, y) {
    console.log(x, y);
}
submit("heba", 10);
///enum///
var deps;
(function (deps) {
    deps[deps["ai"] = 1] = "ai";
    deps[deps["cs"] = 2] = "cs";
    deps[deps["is"] = 3] = "is";
})(deps || (deps = {}));
var factulty = [
    { name: "ali", department: deps.ai },
    { name: "mostafa", department: deps.cs },
    { name: "amir", department: deps.is }
];
console.log(factulty);
///abstract///
var invoice = /** @class */ (function () {
    function invoice() {
    }
    return invoice;
}());

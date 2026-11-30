
let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");

function add() {
    let result = parseFloat(num1.value) + parseFloat(num2.value);
    document.getElementById("result").innerHTML = result;
}

// Arry
let car = ["Toyota","Honda","Kubota"];
console.log(car[1]);

// Object

let person = {
    name: "John",
    age: 30,
    city: "New York",

    fullName: function() {
        return this.name + " " + this.age;
    }
};

console.log(person.name);
console.log(person.fullName());


// jQuery

$(document).ready(function() {
    $("#addBtn").click(()=>{
        let num1 = $("#num1").val();
        let num2 = $("#num2").val();
        let result = parseFloat(num1) + parseFloat(num2);
        $("#result").html(result)
    });
});



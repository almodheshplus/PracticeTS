// Simple Function
function sayHello(name: string): string {
    return `Hello ${name}!`
}
console.log(sayHello("Joe"));

// Choose random item from an Array or String
const randomChoice = (item: string | (string | number)[]): string | number => {
    if (!item.length) throw new Error("You must add value");

    let rand = Math.floor(Math.random() * item.length);
    return item[rand] as string | number;
}

// Creates random strong password
function randomPassword(len: number): string {
    let password: string = "";
    let chars: string = "qwertyu#_+iopasdfghjklzxcvb$%^&*()nmQWERTYUIOPASDF4567GHJKLZXCVBNM123890~!@=-";
    for (let i = 0;i < len;i++) {
        password += randomChoice(chars)
    }
    return password;
}
console.log(randomPassword(12));

// use randomPassword in html
let btn = document.querySelector(".generate") as HTMLButtonElement;
let input = document.querySelector(".rand-password") as HTMLInputElement;

function randomPasswordGen(): void {
    input.value = randomPassword(15);
}

btn.addEventListener("click", randomPasswordGen);
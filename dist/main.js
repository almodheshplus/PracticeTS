function sayHello(name) {
    return `Hello ${name}!`;
}
console.log(sayHello("Joe"));
const randomChoice = (item) => {
    if (!item.length)
        throw new Error("You must add value");
    let rand = Math.floor(Math.random() * item.length);
    return item[rand];
};
function randomPassword(len) {
    let password = "";
    let chars = "qwertyu#_+iopasdfghjklzxcvb$%^&*()nmQWERTYUIOPASDF4567GHJKLZXCVBNM123890~!@=-";
    for (let i = 0; i < len; i++) {
        password += randomChoice(chars);
    }
    return password;
}
console.log(randomPassword(12));
let btn = document.querySelector(".generate");
let input = document.querySelector(".rand-password");
function randomPasswordGen() {
    input.value = randomPassword(15);
}
btn.addEventListener("click", randomPasswordGen);
export {};
//# sourceMappingURL=main.js.map
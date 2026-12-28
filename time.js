let time = document.querySelectorAll(".time");
let date = document.getElementById("date");

function update() {
    const date = new Date();
    const hour = date.getHours() % 12 || 12;
    const min = String(date.getMinutes()).padStart(2, "0");
    const suffix = hour > 12 ? "PM" : "AM";
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const year = date.getFullYear();

    time.forEach(element => {
        element.innerHTML = `${hour}:${min} ${suffix}`;
    });

    date.innerHTML = `${month}-${day}-${year}`;
}

update();
setInterval(update);

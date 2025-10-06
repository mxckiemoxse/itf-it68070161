function changeBalance() {
    alert("Balance updated!");
}

function proceed() {
    const op = document.getElementById("operation").value;
    const amt = parseFloat(document.getElementById("amount").value);
    let acc = parseFloat(document.getElementById("accountBalance").value);

    if (op === "deposit") acc += amt;
    else acc -= amt;

    document.getElementById("accountBalance").value = acc;
    document.getElementById("log").value += `\n${op} ${amt}, new balance: ${acc}`;
}
document.getElementById("ticketForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Halt default browser submit reload behavior

    // 2. Calculate and generate the random ticket alpha-numeric string sequence
    const randomID = Math.floor(100000 + Math.random() * 900000);
    const generatedCode = `RG-TX-${randomID}`;

    // 3. Update DOM text elements natively
    document.getElementById("ticketCodeDisplay").textContent = generatedCode;
    document.getElementById("ticketResult").classList.remove("d-none");

});
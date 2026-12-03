$(document).ready(function () {
    setInterval(function () {
        alert("Please, use me...");
    }, 30000);

    function isPositiveInteger(value) {
        return /^\d+$/.test(value);
    }

    $("#calcForm").on("submit", function (event) {
        event.preventDefault();

        const leftVal = $("#left").val();
        const rightVal = $("#right").val();
        const operator = $("#operator").val();

        if (!isPositiveInteger(leftVal) || !isPositiveInteger(rightVal)) {
            alert("Error : (");
            return;
        }

        const left = parseInt(leftVal, 10);
        const right = parseInt(rightVal, 10);

        if ((operator === "/" || operator === "%") && right === 0) {
            alert("It's over 9000!");
            console.log("It's over 9000!");
            return;
        }

        let result;
        switch (operator) {
            case "+":
                result = left + right;
                break;
            case "-":
                result = left - right;
                break;
            case "*":
                result = left * right;
                break;
            case "/":
                result = left / right;
                break;
            case "%":
                result = left % right;
                break;
        }

        alert(result);
        console.log(result);
    });
});

Bash
cat << 'EOF' > todo.js
const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("newBtn");

function saveCookies() {
    const items = [];
    const divs = ftList.querySelectorAll("div");
    divs.forEach(function (div) {
        items.push(div.textContent);
    });
    const d = new Date();
    d.setTime(d.getTime() + 7 * 24 * 60 * 60 * 1000);
    document.cookie = "ft_list=" + encodeURIComponent(JSON.stringify(items)) + "; expires=" + d.toUTCString() + "; path=/";
}

function createTodoElement(text, shouldSave) {
    const div = document.createElement("div");
    div.textContent = text;

    div.addEventListener("click", function () {
        if (confirm("Do you want to remove this TO DO?")) {
            div.remove();
            saveCookies();
        }
    });

    ftList.insertBefore(div, ftList.firstChild);

    if (shouldSave) {
        saveCookies();
    }
}

function loadCookies() {
    const cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        const parts = cookies[i].split("=");
        if (parts[0] === "ft_list" && parts[1]) {
            try {
                const items = JSON.parse(decodeURIComponent(parts[1]));
                for (let j = items.length - 1; j >= 0; j--) {
                    createTodoElement(items[j], false);
                }
            } catch (e) {
                console.error("Failed to parse cookie:", e);
            }
        }
    }
}

newBtn.addEventListener("click", function () {
    const text = prompt("Enter a new TO DO:");
    if (text !== null && text.trim() !== "") {
        createTodoElement(text.trim(), true);
    }
});

loadCookies();
EOF

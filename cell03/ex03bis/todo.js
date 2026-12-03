$(document).ready(function () {
    const $ftList = $("#ft_list");

    function saveCookies() {
        const items = [];
        $ftList.children("div").each(function () {
            items.push($(this).text());
        });
        const d = new Date();
        d.setTime(d.getTime() + 7 * 24 * 60 * 60 * 1000);
        document.cookie = "ft_list=" + encodeURIComponent(JSON.stringify(items)) + "; expires=" + d.toUTCString() + "; path=/";
    }

    function createTodoElement(text, shouldSave) {
        const $div = $("<div></div>").text(text);

        $div.on("click", function () {
            if (confirm("Do you want to remove this TO DO?")) {
                $(this).remove();
                saveCookies();
            }
        });

        $ftList.prepend($div);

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

    $("#newBtn").on("click", function () {
        const text = prompt("Enter a new TO DO:");
        if (text !== null && text.trim() !== "") {
            createTodoElement(text.trim(), true);
        }
    });

    loadCookies();
});

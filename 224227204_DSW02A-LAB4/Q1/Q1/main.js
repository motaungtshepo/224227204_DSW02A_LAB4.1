const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");

compareBtn.addEventListener("click", function () {
    const expectedText = document.getElementById("expected").value;
    const actualText = document.getElementById("actual").value;
    const result = document.getElementById("result");

    // Clear previous results
    result.innerHTML = "";
    result.className = "";

    // Validation
    if (expectedText.trim() === "" && actualText.trim() === "") {
        const li = document.createElement("li");
        li.textContent = "Please enter text in both areas.";
        result.appendChild(li);
        return;
    }

    const expectedLines = expectedText.split("\n");
    const actualLines = actualText.split("\n");

    let differences = [];

    // Compare line by line
    const maxLength = Math.max(expectedLines.length, actualLines.length);

    for (let i = 0; i < maxLength; i++) {
        if (expectedLines[i] !== actualLines[i]) {
            differences.push(
                `Line ${i + 1} differs:\nExpected: ${expectedLines[i] || ""}\nActual: ${actualLines[i] || ""}`
            );
        }
    }

    // Check line count difference
    if (expectedLines.length !== actualLines.length) {
        const li = document.createElement("li");
        li.textContent = `Number of lines differ: Expected (${expectedLines.length}) vs Actual (${actualLines.length})`;
        result.appendChild(li);
    }

    // Show results
    if (differences.length > 0) {
        result.classList.add("change");

        const header = document.createElement("li");
        header.textContent = "Texts are different";
        result.appendChild(header);

        differences.forEach(diff => {
            const li = document.createElement("li");
            li.textContent = diff;
            result.appendChild(li);
        });

    } else {
        result.classList.add("nochange");

        const li = document.createElement("li");
        li.textContent = "No differences found";
        result.appendChild(li);
    }
});

clearBtn.addEventListener("click", function () {
    document.getElementById("expected").value = "";
    document.getElementById("actual").value = "";

    const result = document.getElementById("result");
    result.innerHTML = "";
    result.className = "";
});
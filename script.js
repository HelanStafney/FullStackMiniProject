var students = [];

document.getElementById('addBtn').onclick = function() {
    var name = document.getElementById('name').value.trim();
    var marksInput = document.getElementById('marks').value.trim();

    if (name === "" || marksInput === "") {
        alert("Please enter both name and marks!");
        return;
    }

    var marks = marksInput.split(',').map(Number);

    // Validate marks
    if (marks.some(isNaN)) {
        alert("Please enter valid numbers for marks separated by commas.");
        return;
    }

    var student = { name: name, marks: marks };
    students.push(student);

    // Update table
    var tbody = document.querySelector('#studentTable tbody');
    tbody.innerHTML = '';

    for (var i = 0; i < students.length; i++) {
        var sum = 0;
        for (var j = 0; j < students[i].marks.length; j++) {
            sum += students[i].marks[j];
        }
        var avg = sum / students[i].marks.length;

        var row = document.createElement('tr');
        row.innerHTML = `<td>${students[i].name}</td><td>${students[i].marks.join(', ')}</td><td>${avg.toFixed(2)}</td>`;
        tbody.appendChild(row);
    }

    // Find top scorer
    var topScorer = students[0];
    var highestAvg = students[0].marks.reduce((a,b)=>a+b)/students[0].marks.length;

    for (var i = 1; i < students.length; i++) {
        var avg = students[i].marks.reduce((a,b)=>a+b)/students[i].marks.length;
        if (avg > highestAvg) {
            highestAvg = avg;
            topScorer = students[i];
        }
    }

    document.getElementById('topScorer').textContent =
        "Top Scorer: " + topScorer.name + " (" + highestAvg.toFixed(2) + ")";

    // Clear input fields
    document.getElementById('name').value = '';
    document.getElementById('marks').value = '';
}

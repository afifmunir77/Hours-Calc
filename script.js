let currentWeek = 1;

document.addEventListener('DOMContentLoaded', () => {
    updateWeekTitle();
    loadTemplate();
    recalculate();
});

document.getElementById('prevWeek').addEventListener('click', () => {
    if (currentWeek > 1) {
        saveTemplate();
        currentWeek--;
        updateWeekTitle();
        loadTemplate();
    }
});

document.getElementById('nextWeek').addEventListener('click', () => {
    saveTemplate();
    currentWeek++;
    updateWeekTitle();
    loadTemplate();
});

document.getElementById('saveTemplate').addEventListener('click', () => {
    saveTemplate();
});

document.getElementById('loadTemplate').addEventListener('click', () => {
    loadTemplate();
});


function updateWeekTitle() {
    document.getElementById('weekTitle').textContent = `Nov Week ${currentWeek}`;
}

function clearTable() {
    const inputs = document.querySelectorAll("#hoursTable tbody input");
    inputs.forEach(input => {
        if (input.type === 'date') {
            input.value = '';
        } else if (input.type === 'number') {
            input.value = '0.0';
        }
    });
    recalculate();
}

function saveTemplate() {
    const tableRows = document.querySelectorAll("#hoursTable tbody tr");
    const templateData = [];
    tableRows.forEach(row => {
        const dateInput = row.querySelector("input[type='date']");
        const numberInput = row.querySelector("input[type='number']");
        templateData.push({
            date: dateInput.value,
            hours: numberInput.value
        });
    });
    localStorage.setItem(`week-${currentWeek}-template`, JSON.stringify(templateData));
}

function loadTemplate() {
    const templateData = JSON.parse(localStorage.getItem(`week-${currentWeek}-template`));
    if (templateData) {
        const tableRows = document.querySelectorAll("#hoursTable tbody tr");
        tableRows.forEach((row, index) => {
            const dateInput = row.querySelector("input[type='date']");
            const numberInput = row.querySelector("input[type='number']");
            dateInput.value = templateData[index].date;
            numberInput.value = templateData[index].hours;
        });
    } else {
        clearTable();
    }
    recalculate();
}

function recalculate() {
  const inputs = document.querySelectorAll("#hoursTable tbody input[type='number']");
  let sum = 0;
  let count = 0;
  inputs.forEach(input => {
    const val = parseFloat(input.value);
    if (!isNaN(val)) {
      sum += val;
      count++;
    }
  });
  const avg = count ? (sum / count) : 0;
  document.getElementById("sumCell").textContent = sum.toFixed(2);
  document.getElementById("avgCell").textContent = avg.toFixed(2);
}

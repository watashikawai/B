const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const labelInput = document.getElementById("labelInput");
const valueInput = document.getElementById("valueInput");
const legend = document.getElementById("legend");

const addBtn = document.querySelector("button");
const clearBtn = document.querySelector(".clear-btn");

let data = [];

const colors = [
    "#ff6b6b", "#4ecdc4", "#45b7d1",
    "#f9c74f", "#90dbf4", "#cdb4db",
    "#ffafcc", "#b9fbc0"
];

function drawPieChart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const total = data.reduce((sum, item) => sum + item.value, 0);
    if (total === 0) return;

    let startAngle = 0;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 200;

    legend.innerHTML = "";

    data.forEach((item, index) => {
        const sliceAngle = (item.value / total) * Math.PI * 2;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            startAngle + sliceAngle
        );
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();

        const percent = ((item.value / total) * 100).toFixed(1);
        legend.innerHTML += `
            <div class="legend-item">
                <div class="legend-color" style="background-color:${item.color}"></div>
                <span>${item.label} (${percent}%)</span>
            </div>
        `;

        startAngle += sliceAngle;
    });
}

addBtn.addEventListener("click", () => {
    const label = labelInput.value.trim();
    const value = Number(valueInput.value);

    if (!label || value <= 0) return;

    data.push({
        label,
        value,
        color: colors[data.length % colors.length]
    });

    labelInput.value = "";
    valueInput.value = "";

    drawPieChart();
});

clearBtn.addEventListener("click", () => {
    data = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    legend.innerHTML = "";
});

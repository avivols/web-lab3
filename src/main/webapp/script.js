const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const errorMessage = document.getElementById('errorMessage');

let scale;

function drawArea(R){
    scale = 200 / R;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width/2, canvas.height/2);
    ctx.scale(scale, -scale);
    ctx.translate(0.5/scale, 0.5/scale);

    ctx.fillStyle = '#5F8ACE';

    // rectangle part
    ctx.fillRect(0, 0, -R, R);

    // sector part
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.arc(0, 0, R, 0, Math.PI/2, false);
    ctx.closePath();
    ctx.fill();

    // triangle part
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -R/2);
    ctx.lineTo(-R, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    // axes
    ctx.lineWidth = 1/scale;
    ctx.strokeStyle='black';
    // x-axis
    ctx.beginPath();
    ctx.moveTo(-canvas.width/2/scale + 10/scale, 0);
    ctx.lineTo(canvas.width/2/scale - 10/scale, 0);
    ctx.stroke();
    // y-axis
    ctx.beginPath();
    ctx.moveTo(0, -canvas.height/2/scale + 10/scale);
    ctx.lineTo(0, canvas.height/2/scale -10/scale);
    ctx.stroke();

    drawTickY(R);
    drawTickY(R/2);
    drawTickY(-R);
    drawTickY(-R/2);

    drawTickX(R);
    drawTickX(R/2);
    drawTickX(-R);
    drawTickX(-R/2);

    function drawArrow(fromX, fromY, toX, toY) {
        const size = 8;
        const angle = Math.atan2(toY - fromY, toX - fromX);

        ctx.beginPath();
        ctx.moveTo(toX, toY);
        ctx.lineTo(toX - size * Math.cos(angle - Math.PI/6), toY - size * Math.sin(angle - Math.PI/6));
        ctx.lineTo(toX - size * Math.cos(angle + Math.PI/6), toY - size * Math.sin(angle + Math.PI/6));
        ctx.closePath();
        ctx.fill();
    }

    function drawTickX(x) {
        ctx.lineWidth = 1/scale;
        const tickSize = 5/scale;
        ctx.beginPath();
        ctx.moveTo(x, -tickSize);
        ctx.lineTo(x, tickSize);
        ctx.stroke();
    }

    function drawTickY(y) {
        ctx.lineWidth = 1/scale;
        const tickSize = 5/scale;
        ctx.beginPath();
        ctx.moveTo(-tickSize, y);
        ctx.lineTo(tickSize, y);
        ctx.stroke();
    }

    ctx.save();
    ctx.scale(1, -1);
    const fontSize = 17/scale;
    ctx.font = fontSize + 'px serif';
    ctx.fillStyle = 'black';
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';

    // TEXT R, R/2, -R, -R/2
    // по Y
    ctx.fillText('R', 10/scale, -R);
    ctx.fillText('R/2', 10/scale, -R/2);
    ctx.fillText('-R/2', 10/scale, R/2);
    ctx.fillText('-R', 10/scale, R);

    // по X
    ctx.fillText('R', R - 5/scale, -10/scale);
    ctx.fillText('R/2', R/2 - 12/scale, -10/scale);
    ctx.fillText('-R/2', -R/2 - 12/scale, -10/scale);
    ctx.fillText('-R', -R - 12/scale, -10/scale);

    ctx.restore();

    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.fillStyle = 'black';
    ctx.font = '16px serif';

    drawArrow(20, cy, canvas.width - 10, cy);
    drawArrow(cx, canvas.height - 20, cx, 10);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('x', canvas.width - 15, cy - 8);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('y', cx + 8, 12);
}

function drawPoint(x, y, hit){
    ctx.setTransform(1, 0 , 0, 1, 0, 0);
    ctx.translate(canvas.width/2, canvas.height/2);
    ctx.scale(scale, -scale);
    ctx.translate(0.5/scale, 0.5/scale);

    if (hit) {
        ctx.fillStyle = '#00EB0B';
    } else {
        ctx.fillStyle = '#FF0000';
    }


    ctx.beginPath();
    ctx.arc(x, y, 4/scale, 0, 2*Math.PI);
    ctx.fill();

    ctx.setTransform(1, 0, 0, 1, 0, 0);
}

// function for validating X and R
function isInRange(value, min, max){
    if (value.trim()==='') return false;
    const num = Number(value);
    if (isNaN(num)) return false;
    return num >= min && num <= max;
}

// constants for X & Y range
const xMin = -5;
const xMax = 5;

const yMin = -5;
const yMax = 3;

function getSelectedR(){
    const checked = document.querySelector('input[name="r"]:checked');
    return checked ? checked.value : null;
}

const form = document.getElementById('pointForm');
form.addEventListener('submit', (event) => {
    const x = document.getElementById('xValue').value.trim();
    const yChecked = document.querySelectorAll('input[name="y"]:checked');
    const r = getSelectedR();

    if (!isInRange(x, xMin, xMax) || yChecked.length=== 0 || r===null){
        errorMessage.textContent = 'Проверьте введенные координаты: X[-5..5], Y, R';
        event.preventDefault();
        return;
    }
    errorMessage.textContent = '';
});

document.querySelectorAll('input[name="r"]').forEach(radio => {
    radio.addEventListener('change', () => {
        redraw(radio.value);
        errorMessage.textContent = '';
    });
});

const radiusFromUrl = new URLSearchParams(window.location.search).get('r');
for (const radio of document.querySelectorAll('input[name="r"]')){
    if (radio.value === radiusFromUrl){
        radio.checked = true;
        break;
    }
}

redraw(getSelectedR());

canvas.addEventListener('click', (event) => {
    const r = getSelectedR();
    if (r === null) {
        errorMessage.textContent = 'Невозможно определить координаты, проверьте введенный R';
        return;
    }

    const rect = canvas.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;

    const x = (px - canvas.width/2)/scale;
    const y = (- py + canvas.height/2)/scale;

    if (x < xMin || x > xMax || y < yMin || y > yMax){
        errorMessage.textContent = 'Точка вне допустимой области: X[-5..5], Y[-5..3]';
        return;
    }

    errorMessage.textContent = '';

    window.location.href = 'controller?' + new URLSearchParams({x: x, y: y, r: r});
});

function redraw(selectedR){
    if (selectedR === null){
        drawArea(3);
        return;
    }
    const radius = Number(selectedR);
    drawArea(radius);

    for (const point of savedPoints){
        if (point.r === radius){
            drawPoint(point.x, point.y, point.hit);
        }
    }
}
function check() {
    let x = parseFloat(document.getElementById('X').value);
    let y = parseFloat(document.getElementById('Y').value);
    let z = parseFloat(document.getElementById('Z').value);
    let resultField = document.getElementById('result');

    if (isNaN(x) || isNaN(y) || isNaN(z) || x <= 0 || y <= 0 || z <= 0) {
        resultField.value = "Ошибка: введите положительные числа";
        return;
    }

    if (x + y > z && x + z > y && y + z > x) {
        
        let sides = [x, y, z];
        sides.sort((a, b) => a - b);
        
        let a = sides[0];
        let b = sides[1];
        let c = sides[2]; 
        
        let pythagoras = a * a + b * b - c * c;
        
        if (Math.abs(pythagoras) < 0.0001) {
            resultField.innerText = "Треугольник существует и является прямоугольным";
        } else {
            resultField.innerText = "Треугольник существует, но не является прямоугольным";
        }
    } else {
        resultField.innerText = "Треугольник с такими сторонами не существует";
    }
}

const elementVerify = document.getElementById("check");
elementVerify.addEventListener('click', check);
const input = document.querySelector('#input');
const button = document.querySelector('#button');
const output = document.querySelector('#output');

button.addEventListener('click', () => {
    const operation = input.value;
    const components = operation.split(' ');

    let result;
    if (components.length === 3) {
        const [num1, operator, num2] = components;
        switch (operator) {
            case '+':
                result = parseFloat(num1) + parseFloat(num2);
                break;
            case '-':
                result = parseFloat(num1) - parseFloat(num2);
                break;
            case '*':
                result = parseFloat(num1) * parseFloat(num2);
                break;
            case '/':
                if (parseFloat(num2) === 0) {
                    output.textContent = 'Error: No se puede dividir por cero';
                    return;
                }
                result = parseFloat(num1) / parseFloat(num2);
                break;
            default:
                output.textContent = 'Error: Operador no válido';
                return;
        }
        output.textContent = result;
    } else {
        output.textContent = 'Error: Operación inválida';
    }
});

// Operaciones avanzadas
document.querySelector('#sin').addEventListener('click', () => {
    const value = parseFloat(input.value);
    if (isNaN(value)) {
        output.textContent = 'Error: Ingrese un número válido';
        return;
    }
    output.textContent = Math.sin(value * Math.PI / 180); // Grados
});

document.querySelector('#cos').addEventListener('click', () => {
    const value = parseFloat(input.value);
    if (isNaN(value)) {
        output.textContent = 'Error: Ingrese un número válido';
        return;
    }
    output.textContent = Math.cos(value * Math.PI / 180);
});

document.querySelector('#tan').addEventListener('click', () => {
    const value = parseFloat(input.value);
    if (isNaN(value)) {
        output.textContent = 'Error: Ingrese un número válido';
        return;
    }
    output.textContent = Math.tan(value * Math.PI / 180);
});

document.querySelector('#sqrt').addEventListener('click', () => {
    const value = parseFloat(input.value);
    if (isNaN(value)) {
        output.textContent = 'Error: Ingrese un número válido';
        return;
    }
    if (value < 0) {
        output.textContent = 'Error: No se puede calcular la raíz de un número negativo';
        return;
    }
    output.textContent = Math.sqrt(value);
});

document.querySelector('#exp').addEventListener('click', () => {
    const value = parseFloat(input.value);
    if (isNaN(value)) {
        output.textContent = 'Error: Ingrese un número válido';
        return;
    }
    output.textContent = Math.pow(value, 2); // Solo potencia 2
});
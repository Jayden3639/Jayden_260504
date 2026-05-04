const generateBtn = document.getElementById('generate-btn');
const lottoNumbersDiv = document.getElementById('lotto-numbers');

generateBtn.addEventListener('click', () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }

    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    lottoNumbersDiv.innerHTML = '';
    for (const number of sortedNumbers) {
        const numberSpan = document.createElement('span');
        numberSpan.classList.add('number');
        numberSpan.textContent = number;
        lottoNumbersDiv.appendChild(numberSpan);
    }
});

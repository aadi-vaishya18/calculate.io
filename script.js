    // JavaScript for calculator functionality
    document.addEventListener('DOMContentLoaded', () => {
        const resultDisplay = document.querySelector('.result p');
        let currentInput = '';
        let lastInput = '';
        let operator = null;
        let resetNext = false;

        function updateDisplay() {
            resultDisplay.textContent = currentInput || '0';
        }

        function calculate() {
            try {
                // Replace 'x' with '*' for multiplication
                const expression = currentInput.replace(/x/g, '*');
                // Evaluate the expression safely
                const evalResult = Function('"use strict";return (' + expression + ')')();
                currentInput = String(evalResult);
            } catch (e) {
                currentInput = 'Error';
            }
        }

        document.querySelectorAll('button').forEach(button => {
            button.addEventListener('click', () => {
                const btnClass = button.className;
                const btnText = button.textContent;

                if (btnClass === 'ac') {
                    currentInput = '';
                    operator = null;
                    resetNext = false;
                    updateDisplay();
                    return;
                }

                if (btnClass === 'de') {
                    if (resetNext) {
                        currentInput = '';
                        resetNext = false;
                    } else {
                        currentInput = currentInput.slice(0, -1);
                    }
                    updateDisplay();
                    return;
                }

                if (btnClass === 'equal') {
                    calculate();
                    updateDisplay();
                    resetNext = true;
                    return;
                }

                if (['add', 'sub', 'mul', 'division'].includes(btnClass)) {
                    if (resetNext) resetNext = false;
                    if (currentInput === '') return;
                    const lastChar = currentInput.slice(-1);
                    if (['+', '-', 'x', '/'].includes(lastChar)) {
                        currentInput = currentInput.slice(0, -1) + btnText;
                    } else {
                        currentInput += btnText;
                    }
                    updateDisplay();
                    return;
                }

                if (btnClass === 'decimal') {
                    if (resetNext) {
                        currentInput = '0.';
                        resetNext = false;
                        updateDisplay();
                        return;
                    }
                    // Prevent multiple decimals in the current number
                    const parts = currentInput.split(/[\+\-\x\/]/);
                    const lastPart = parts[parts.length - 1];
                    if (!lastPart.includes('.')) {
                        currentInput += '.';
                    }
                    updateDisplay();
                    return;
                }

                if (btnClass === 'dzero') {
                    if (resetNext) {
                        currentInput = '00';
                        resetNext = false;
                    } else {
                        currentInput += '00';
                    }
                    updateDisplay();
                    return;
                }

                if (btnClass === 'zero') {
                    if (resetNext) {
                        currentInput = '0';
                        resetNext = false;
                    } else {
                        currentInput += '0';
                    }
                    updateDisplay();
                    return;
                }

                // For number buttons (one, two, three, four, five, six, seven, eight, nine)
                if (['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'].includes(btnClass)) {
                    if (resetNext) {
                        currentInput = btnText;
                        resetNext = false;
                    } else {
                        currentInput += btnText;
                    }
                    updateDisplay();
                    return;
                }
            });
        });
    });

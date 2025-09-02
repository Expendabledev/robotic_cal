
        let isRobotMode = false;
        let currentInput = '0';
        let operator = null;
        let previousInput = null;
        let waitingForNewInput = false;

        const display = document.getElementById('display');
        const robotFace = document.getElementById('robotFace');
        const robotText = document.getElementById('robotText');
        const powerBtn = document.getElementById('powerBtn');
        const startupAnimation = document.getElementById('startupAnimation');

        function updateDisplay() {
            display.textContent = currentInput;
            
            if (isRobotMode) {
             
                if (!isNaN(currentInput) && currentInput !== '0') {
                    display.textContent = `[${currentInput}]`;
                }
            }
        }

        function togglePower() {
            isRobotMode = !isRobotMode;
            
            if (isRobotMode) {
                // Activate robot mode
                startupAnimation.style.display = 'flex';
                
                setTimeout(() => {
                    startupAnimation.style.display = 'none';
                    display.classList.add('robot-mode');
                    robotFace.classList.add('active');
                    robotText.classList.add('active');
                    powerBtn.classList.add('robot-active');
                    
                   
                    currentInput = 'HELLO HUMAN';
                    updateDisplay();
                    
                    setTimeout(() => {
                        currentInput = '0';
                        updateDisplay();
                    }, 2000);
                }, 3000);
                
            } else {
                // Deactivate robot mode
                display.classList.remove('robot-mode');
                robotFace.classList.remove('active');
                robotText.classList.remove('active');
                powerBtn.classList.remove('robot-active');
                currentInput = '0';
                operator = null;
                previousInput = null;
                waitingForNewInput = false;
                updateDisplay();
            }
        }

        function inputNumber(num) {
            if (!isRobotMode) return;
            
            if (waitingForNewInput) {
                currentInput = num;
                waitingForNewInput = false;
            } else {
                currentInput = currentInput === '0' ? num : currentInput + num;
            }
            updateDisplay();
            
           
            playRobotSound();
        }

        function inputOperator(op) {
            if (!isRobotMode) return;
            
            if (operator && !waitingForNewInput) {
                calculate();
            }
            
            previousInput = currentInput;
            operator = op;
            waitingForNewInput = true;
            
            // Show operator in robot style
            setTimeout(() => {
                display.textContent = `${previousInput} ${op} _`;
            }, 100);
        }

        function calculate() {
            if (!isRobotMode || !operator || !previousInput) return;
            
            let result;
            const prev = parseFloat(previousInput);
            const current = parseFloat(currentInput);
            
            // Robot thinking animation
            display.textContent = 'COMPUTING...';
            robotFace.innerHTML = '◐ ◑<br>▔▔▔';
            
            setTimeout(() => {
                switch (operator) {
                    case '+':
                        result = prev + current;
                        break;
                    case '-':
                        result = prev - current;
                        break;
                    case '*':
                        result = prev * current;
                        break;
                    case '/':
                        result = current !== 0 ? prev / current : 'ERROR';
                        break;
                }
                
                currentInput = result.toString();
                operator = null;
                previousInput = null;
                waitingForNewInput = true;
                
                // Robot celebration for successful calculation
                if (result !== 'ERROR') {
                    robotFace.innerHTML = '◉ ◉<br>▔▪▔';
                    setTimeout(() => {
                        robotFace.innerHTML = '◉ ◉<br>▔▔▔';
                    }, 1000);
                } else {
                    robotFace.innerHTML = '✗ ✗<br>▔▔▔';
                    setTimeout(() => {
                        robotFace.innerHTML = '◉ ◉<br>▔▔▔';
                    }, 1500);
                }
                
                updateDisplay();
            }, 800);
        }

        function clearDisplay() {
            if (!isRobotMode) return;
            
            currentInput = '0';
            operator = null;
            previousInput = null;
            waitingForNewInput = false;
            updateDisplay();
            
            // Robot clearing animation
            robotFace.innerHTML = '○ ○<br>▔▔▔';
            setTimeout(() => {
                robotFace.innerHTML = '◉ ◉<br>▔▔▔';
            }, 500);
        }

        function deleteLast() {
            if (!isRobotMode) return;
            
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
        }

        function playRobotSound() {
            // Visual feedback for button press in robot mode
            const buttons = document.querySelectorAll('.btn');
            buttons.forEach(btn => {
                if (btn === event.target) {
                    btn.style.boxShadow = '0 0 15px rgba(0, 255, 255, 0.5)';
                    setTimeout(() => {
                        btn.style.boxShadow = '';
                    }, 200);
                }
            });
        }

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (!isRobotMode) return;
            
            if (e.key >= '0' && e.key <= '9') {
                inputNumber(e.key);
            } else if (e.key === '.') {
                inputNumber('.');
            } else if (e.key === '+') {
                inputOperator('+');
            } else if (e.key === '-') {
                inputOperator('-');
            } else if (e.key === '*') {
                inputOperator('*');
            } else if (e.key === '/') {
                e.preventDefault();
                inputOperator('/');
            } else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                calculate();
            } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
                clearDisplay();
            } else if (e.key === 'Backspace') {
                deleteLast();
            }
        });

        // Initialize display
        updateDisplay();

        
        setInterval(() => {
            if (isRobotMode && Math.random() < 0.1) {
                const originalFace = robotFace.innerHTML;
                robotFace.innerHTML = '◉ ◎<br>▔▔▔';
                setTimeout(() => {
                    robotFace.innerHTML = originalFace;
                }, 300);
            }
        }, 3000);
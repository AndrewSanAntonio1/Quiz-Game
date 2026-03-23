const displayFinalScore = document.querySelector('.display-score');
        const quizResult = document.querySelector('.quiz-result');
        const container = document.querySelector('.container');
        const quizButton = document.querySelector('.js-start-quiz-button');

        const question = [
            document.querySelector('.question1'),
            document.querySelector('.question2'),
            document.querySelector('.question3'),
            document.querySelector('.question4'),
            document.querySelector('.question5')
        ];

        let currentQues = 0;
        let score = 0;

        quizButton.addEventListener('click', () => {
            container.style.display = 'none';
            question[currentQues].style.display = 'block';
        });

        function nextQues(isCorrect) {
            if(isCorrect){
                score += 1;
            }

            question[currentQues].style.display = 'none';
            currentQues++;

            if (currentQues < question.length) {
                question[currentQues].style.display = 'block'; 
                question[currentQues].querySelector('.js-score').innerHTML = `Score: ${score}`;
            } else {
                quizResult.style.display = 'block';
                displayFinalScore.innerHTML = `You scored ${score} out of 5`;
            }
        }

        question.forEach((question, index) => { 
            const options = question.querySelectorAll('.option');

            options.forEach(option => {
                option.addEventListener('click', () => {

                    let correct = false;
                    switch(index){
                        case 0:
                            correct = option.textContent === 'Paris'; 
                            break;
                        case 1:
                            correct = option.textContent === 'Mars';
                            break;
                        case 2:
                            correct = option.textContent === 'Pacific Ocean'; 
                            break;
                        case 3:
                            correct = option.textContent === 'Banana'; 
                            break;
                        case 4:
                            correct = option.textContent === 'Au'; 
                            break;
                    }

                    const progressBar = question.querySelector('div.progress > div');
                    progressBar.style.width = `${(index+1)/question.length*100}%`;

                    question.querySelector('.js-score').textContent = `Score: ${score + (correct ? 1 : 0)}`;

                    nextQues(correct); 
                });
            });
        });
        document.querySelector('.js-restart-quiz-button').addEventListener('click', () => {
            score = 0;
            currentQues = 0;
            quizResult.style.display = 'none';
            question[currentQues].style.display = 'block';
            question[currentQues].querySelector('.js-score').innerHTML = `Score: ${score}`;
        })
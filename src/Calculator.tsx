import { useState } from 'react';
import Buttons from './component/Buttons'
import Display from './component/Display'
import React from 'react';
import ErrorMessage from './component/ErrorMessage';
import AnswerDisplay from './component/AnswerDisplay';

function Calculator() {
    const [input, setInput] = useState<string>('');
    const [answer, setAnswer] = useState<string>('');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [isInvalid, setIsInvalid] = useState<boolean>(false);

    const inputRef = React.useRef<HTMLInputElement>(null);

    const buttonClickOnly = ["AC", "C", "+/-", "=", "ANS"]

    const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
        if (event.relatedTarget !== event.target) {
            event.target.focus();

            const currentInput = event.target;
            const relatedInput = event.relatedTarget as HTMLInputElement;
            const relatedInputValue = relatedInput.textContent ?? "";

            console.log(relatedInputValue)

            const startPosition = currentInput.selectionStart ?? 0;
            const endPosition = currentInput?.selectionEnd ?? 0;

            if(buttonClickOnly.includes(relatedInputValue)){
                return;
            }
            else if(relatedInputValue === '⌫'){
                const leftOfCursor = input.substring(0, startPosition)
                const indexBeingBackspacedTo = startPosition - (leftOfCursor.endsWith('Ans') ? 3 : 1);
                const newInput = input.substring(0, indexBeingBackspacedTo)  + input.substring(endPosition)
                setInput(newInput)
                requestAnimationFrame(() => {
                    currentInput?.setSelectionRange(indexBeingBackspacedTo, indexBeingBackspacedTo);
                });
            }
            else if (relatedInputValue === "<" || relatedInputValue === ">"){
                const willMoveLeft = (relatedInputValue === "<");
                let newPosition;
                if(willMoveLeft){
                    const leftOfCursor = input.substring(0, startPosition)
                    const maxStartPosition = leftOfCursor.endsWith('Ans') ? startPosition - 3 : startPosition - 1;
                    newPosition = Math.max(0, maxStartPosition)
                }
                else{
                    const rightOfCursor = input.substring(startPosition)
                    const maxEndPosition = rightOfCursor.startsWith('Ans') ? startPosition + 3 : startPosition + 1;
                    newPosition = Math.min(currentInput?.value.length ?? 0, maxEndPosition)
                }
                currentInput?.setSelectionRange(newPosition, newPosition);
            }
            else if (relatedInputValue === "()") {
                const numberOfLeftParentheses = input.split("(").length - 1;
                const numberOfRightParentheses = input.split(")").length - 1;
                const charToInput = numberOfLeftParentheses !== numberOfRightParentheses ? ")" : "("
                const newInput = input.substring(0, startPosition) + charToInput + input.substring(endPosition)
                setInput(newInput);
                requestAnimationFrame(() => {
                    currentInput?.setSelectionRange(startPosition + 1, startPosition + 1);
                })
            }
            else{
                const newInput = input.substring(0, startPosition) + relatedInputValue + input.substring(endPosition)
                setInput(newInput);
                requestAnimationFrame(() => {
                    currentInput?.setSelectionRange(startPosition + 1, startPosition + 1);
                })
            }

        }
    }

    const handleButtonClick = (value: string | number): void => {
        if(value==='AC'){
            setInput('');
            setAnswer('');
            setErrorMessage('');
            setIsInvalid(false)
        }
        else if(value==='C'){
            setInput('');
        }
        else if (value === "+/-"){
            const inputIsNegative = input.charAt(0) === '-';
            const newInput = inputIsNegative ? input.substring(1) : "-" + input;
            setInput(newInput);
        }
        else if (value === 'ANS'){
            const hasNoAnswer = answer === '';
            setErrorMessage(hasNoAnswer ? "There is no answer to be referred to." : "")
            setIsInvalid(hasNoAnswer)
            if(!hasNoAnswer){
                setInput(input + 'Ans');
            }
        }
        else if (value === '=') {
            // Evaluate the expression
            try {
                let newInput = input.replaceAll('^', '**').replaceAll('π', Math.PI.toString());
                if(input.includes('Ans')){
                    console.log(answer)
                    newInput = (newInput || input).replace("Ans", answer)
                    if(input.includes("-")){
                        newInput = newInput.replace("--", "");
                    }
                }

                let currentAnswer = eval(newInput).toString();

                if(currentAnswer.includes("Infinity")){
                    setErrorMessage("Cannot divide by 0.")
                    setIsInvalid(true)
                }
                else{
                    setAnswer(currentAnswer);
                    setInput('');

                    setErrorMessage('');
                    setIsInvalid(false);
                }
            } catch (error) {
                if(input === ''){
                    setErrorMessage("Please input something in the calculator.")
                }
                else if(error instanceof Error){
                    setErrorMessage(error.message)
                }
                else{
                    setErrorMessage("An unexpected error occured: " + String(error));
                }
                setIsInvalid(true);
            }
        }

        else{
            return;
        }
    };

    return (
        <>
            <main>
                <div className="calculator">
                    <h1>Calculator App</h1>
                    <Display className={isInvalid ? "error-display" : "calculator-display"} 
                             onBlur={handleBlur} 
                             ref={inputRef} 
                             value={input}
                    />
                    {answer !== '' && <AnswerDisplay answer={answer}/>}
                    {isInvalid && <ErrorMessage errorMessage={errorMessage}/>}
                    <Buttons onMouseDown={handleButtonClick}/>
                </div>
            </main>
        </>
    )
}

export default Calculator
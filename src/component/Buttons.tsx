import React from "react";

interface ButtonProps {
    label: string;
    type: string;
}

const calculatorButtonRows: ButtonProps[] = [
    {label: "ANS", type: 'answer'},
    {label: '⌫', type: 'backspace'},
    {label: '<', type: 'left'},
    {label: '>', type: 'right'},
    {label: "()", type: 'operand'},
    {label: '^', type: 'operand'},
    {label: '+/-', type: 'operand'},
    {label: '%', type: 'operand'},
    {label: "1", type: 'digit'},
    {label: '2', type: 'digit'},
    {label: '3', type: 'digit'},
    {label: '+', type: 'operand'},
    {label: '4', type: 'digit'},
    {label: '5', type: 'digit'},
    {label: '6', type: 'digit'},
    {label: '-', type: 'operand'},
    {label: '7', type: 'digit'},
    {label: '8', type: 'digit'},
    {label: '9', type: 'digit'},
    {label: '*', type: 'operand'},
    {label: '0', type: 'digit'},
    {label: '.', type: 'operand'},
    {label: 'π', type: 'constant'},
    {label: '/', type: 'operand'},
    {label: 'C', type: 'clear'},
    {label: 'AC', type: 'allclear'},
    {label: '=', type: 'equals'},
];

function Buttons({ onMouseDown }: {onMouseDown: (value: string | number, value2: string) => void}) {
    return (
        <>
            <div id="buttons">
            {calculatorButtonRows.map(btn => (
                <button key={btn.label} className={btn.type} onClick={() => onMouseDown(btn.label, btn.type)}>{btn.label}</button>
            ))}
            </div>
        </>
    );
};

export default Buttons;
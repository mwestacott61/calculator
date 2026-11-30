import React, { forwardRef, type ComponentPropsWithRef, type InputHTMLAttributes } from 'react';

interface AnswerDisplayProps {
    answer: string;
}

export function AnswerDisplay({answer} : AnswerDisplayProps) {
    return <p>Current answer: {answer}</p>
}

export default AnswerDisplay
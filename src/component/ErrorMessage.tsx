interface ErrorMessageProps {
    errorMessage: string;
}

export function ErrorMessage({ errorMessage } : ErrorMessageProps) {
    return (<p>{errorMessage}</p>);
}

export default ErrorMessage
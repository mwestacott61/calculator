import React, { forwardRef, type ComponentPropsWithRef, type InputHTMLAttributes } from 'react';

type DisplayProps = Omit<ComponentPropsWithRef<'input'>, 'value'> & {
    value: string | null;
}

export function Display({value, ref, onBlur, className, ...props} : DisplayProps) {
    return (
        <input className={className}
        ref={ref}
            type="text" 
            id="display" 
            inputMode='none' 
            value={value ?? ""}
            placeholder="Enter something!"
            onBlur={onBlur}
            autoFocus
            readOnly
            {...props}
        />
    );
}

export default Display
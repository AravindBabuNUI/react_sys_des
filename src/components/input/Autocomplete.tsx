import React, { useEffect, useState } from 'react'

type OptionType = {
    label: string;
    value: string | number;
}[] | string[]

interface AutocompleteProps {
    value: string;
    options: OptionType;
    onChange: (value: string,event: React.ChangeEvent<HTMLInputElement>) => void;
    onSelect: (value: string) => void;
}

function Autocomplete({value, options, onChange, onSelect}: AutocompleteProps) {
    const [showOptions, setShowOptions] = useState(false);

    useEffect(() => {
        if(options.length !== 0) {
            setShowOptions(true);
        }
    }, [options]);

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value,e);
    }

    const handleFocusInput = () => {
        if(options.length > 0) {
            setShowOptions(true);
        }
    }

  return (
    <div>
        <input value={value} onChange={handleOnChange} onBlur={() => setShowOptions(false)} onFocus={handleFocusInput} />
        {
            showOptions ? (
                <ul>
                    {options.map((option, index) => (
                        <li key={`${option}-${index}`} value={option}>{option}</li>
                    ))}
                </ul>
            ) : null
        }
    </div>
  )
}

export default Autocomplete
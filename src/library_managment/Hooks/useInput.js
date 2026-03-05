import { useState } from "react";


function useInput() {
    const [enteredValue, setEnteredValue] = useState('');
    const [isTouched, setTouched] = useState(false);
    function valueChangeHandler(event) {
        setEnteredValue(event.target.value);
    }

    function onBlurChangeHandler() {
        setTouched(true);
    }

    function resetHandler() {
        setTouched(false)
        setEnteredValue('');
    }

    return {
        enteredValue,
        isTouched,
        valueChangeHandler,
        onBlurChangeHandler,
        resetHandler,


    }

}

export default useInput;
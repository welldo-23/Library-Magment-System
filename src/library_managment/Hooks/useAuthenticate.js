import { useState } from "react";

function useAuthenticate() {
    const [isClicked, setIsClicked] = useState(false);


    function onClickHandler() {
        setIsClicked(true);
    }

    function onExitHandler() {
        setIsClicked(false);
    }

    return {
        isClicked,
        onClickHandler,
        onExitHandler,
    }
}

export default useAuthenticate;
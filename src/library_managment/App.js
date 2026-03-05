import React, { useState, Fragment } from "react";
import BooksContent from "./bookContent/bookContent";
import NavBar from "./Header/navigationBar";
import Admin from "./forms/adminLogInForm";
import useAuthenticate from "./Hooks/useAuthenticate";
import CreateAccount from "./forms/adminCreatAccount";
import OrderedItem from "./bookContent/orderedItem";


function App() {
    const [books, setBooks] = useState([]);
    const [orders, setOrders] = useState([]);
    const [userData, setUserData] = useState([]);


    const { isClicked,
        onClickHandler: logInHandler,
        onExitHandler: logOutHandler,

    } = useAuthenticate();
    const { isClicked: showOrder,
        onClickHandler: showOrderHandler,
        onExitHandler: hideOrderHandler,

    } = useAuthenticate();
    const { isClicked: isOrdered,
        onClickHandler: orderHandler,
        onExitHandler: ExitHandler,

    } = useAuthenticate();

    const { isClicked: isLoading,
        onClickHandler: loadingHandler,
        onExitHandler: stopLoadingHandler,

    } = useAuthenticate();
    const {
        isClicked: onSignUp,
        onClickHandler: signUpHandler,
        onExitHandler: signOutHandler,
    } = useAuthenticate();


    function handleAddOrder(order) {
        setOrders(prev => {
            return [...prev, order]
        });
    }
    function userdataAdded(data) {
        setUserData(data)
    }

    
        async function fetchDataHandler() {
            const response = await fetch("https://library-managment-system-edde6-default-rtdb.firebaseio.com/userAuthenticate.json")
            if (!response.ok) {
                throw new Error("request failed!");
            }

            const data = await response.json();
            const loadedData = [];
            for (const key in data) {
                loadedData.push({
                    id: key,
                    email: data[key].email,
                    password: data[key].password,

                })
            }
            setUserData(loadedData);

        }
       


    // useEffect(() => { 
     async function fetchBookHandler() {
        loadingHandler();
        const response = await fetch("https://library-managment-system-edde6-default-rtdb.firebaseio.com/store.json");
        if (!response.ok) {
            throw new Error("request failed!")
        }
        const data = await response.json();

        const loadedMovies = [];
        for (const key in data) {
            loadedMovies.push({
                id: key,
                title: data[key].title,
                description: data[key].description,
                date: new Date(data[key].date).getFullYear(),
            });
        }

        setBooks(loadedMovies);
        stopLoadingHandler();
        }
        // fetchBookHandler()
    // }, []);

    async function bookAddHandler(data) {
        await fetch("https://library-managment-system-edde6-default-rtdb.firebaseio.com/store.json",
            {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    "Content-Type": "application/json",
                },

            });
    }

 async function onSubmitDataHandler(userdata) {
        await fetch("https://library-managment-system-edde6-default-rtdb.firebaseio.com/userAuthenticate.json", {
            method: "POST",
            body: JSON.stringify(userdata),
            headers: {
                "Content-Type": "application/json",
            },
        }
        )
    }

    return (
        <Fragment>
            <NavBar
                onShowOrder={showOrderHandler}
                onHideOrder={hideOrderHandler}
                showOrder={showOrder}
                onClick={logInHandler}
                onlogin={logOutHandler}
                isClicked={isClicked}
                signUp={onSignUp}
                onSignUp={signUpHandler}
                onsignOut={signOutHandler}
                orders={orders}
                onExit={ExitHandler}
                onuAdddser={userdataAdded} />
            
            <div>
                       {onSignUp && <CreateAccount
                        onClick={signOutHandler}
                        onsubmitData={onSubmitDataHandler} />}
                    {showOrder && <OrderedItem
                        data={orders}
                        onExit={hideOrderHandler} />} 
                    </div>

            {isClicked && (<Admin
                userData={userData}
                onLogin={fetchDataHandler}
                onAdd={bookAddHandler} />)}

            {(!isClicked && !onSignUp && !showOrder) && <BooksContent
                showsearchBar={
                    {
                        isNClicked: !isClicked,
                        nOnSignUp: !onSignUp,
                        nshowOrder: !showOrder,
                        isNOrdered: !isOrdered
                    }
                }
                onHideOrder={hideOrderHandler}
                orders={orders}
                onDataOrder={handleAddOrder}
                onOrder={orderHandler}
                exit={ExitHandler}
                isorder={isOrdered}
                items={books}
                onClick={fetchBookHandler}
                isLoading={isLoading} />}
        </Fragment>
    )
}
export default App;
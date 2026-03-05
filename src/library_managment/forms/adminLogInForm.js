import React, { useState, Fragment } from "react";
import Classes from "../Libray.module.css";
import BookStore from "./booksInputForm";
import useInput from "../Hooks/useInput";


function Admin(props) {
    const [formIsValid, setFormIsValid] = useState(false);
    const {
        enteredValue: enteredEmail,
        isTouched: emailTouched,
        valueChangeHandler: emailChangeHandler,
        onBlurChangeHandler: emailBlurChangeHandler,
        resetHandler: emailReset,
    } = useInput();
    const {
        enteredValue: enteredPassword,
        isTouched: passwordTouched,
        valueChangeHandler: passwordChangeHandler,
        onBlurChangeHandler: passwordBlurChangeHandler,
        resetHandler: passwordReset,
    } = useInput();


    async function adminLogInHandler(event) {
        event.preventDefault();
        emailBlurChangeHandler();
        passwordBlurChangeHandler();
        await props.onLogin();

        const admin = props.userData.find((user =>
            user.email === enteredEmail && user.password === enteredPassword
        ));

        if (!admin) {
            return;
        }

        setFormIsValid(true)
        emailReset();
        passwordReset();
        console.log(props.userData);

    };

    function bookDataAddHandler(data) {
        props.onAdd(data)
    };


    return (
        <Fragment>
            {formIsValid && <BookStore onAdd={bookDataAddHandler} />}
            {!formIsValid && <form className={Classes.admin_login} onSubmit={adminLogInHandler}>
                <div>
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        value={enteredEmail}
                        onChange={emailChangeHandler}
                        onBlur={emailBlurChangeHandler} />
                    {!enteredEmail.includes('@') && emailTouched && <p style={{
                        color: "red",
                        marginLeft: "10%"
                    }}>invalid email, please enter valid email.</p>}
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={enteredPassword}
                        onChange={passwordChangeHandler}
                        onBlur={passwordBlurChangeHandler} />
                    {enteredPassword.length < 8 && passwordTouched && <p style={{
                        color: "red",
                        marginLeft: "10%"
                    }}>password must have at least 8 character.</p>}
                </div>
                <button type="submit">Log In</button>

            </form>}
        </Fragment>
    )
}
export default Admin;

import React, { Fragment } from "react";
import Classes from "../Libray.module.css";
import useInput from "../Hooks/useInput";

function CreateAccount(props) {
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

    function adminLogInHandler(event) {
        event.preventDefault();
        emailBlurChangeHandler();
        passwordBlurChangeHandler();

        if (!enteredEmail.includes('@') || enteredPassword < 8) {
            return;
        }
        const userdata = {
            email: enteredEmail,
            password: enteredPassword

        }
        props.onsubmitData(userdata);
        emailReset();
        passwordReset();

    };


    return (
        <Fragment>

            <form className={Classes.admin_login} onSubmit={adminLogInHandler}>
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
                <div className={Classes.btn_singup}>
                    <button type="submit">Create</button>
                    <button style={{ marginLeft: "10px" }} onClick={props.onClick}>Exit</button>
                </div>

            </form>
        </Fragment>
    )
}
export default CreateAccount;

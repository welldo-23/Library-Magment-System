import React, { useState, Fragment } from "react";
import OrderedItem from "../bookContent/orderedItem";
import classes from "../Libray.module.css"
import useInput from "../Hooks/useInput";

function BookOrderForm(props) {
    const [isSubmitted, setSubmitted] = useState(false);
    const {
        enteredValue: enteredFirstName,
        isTouched: firstNameTouched,
        valueChangeHandler: firstNameValueChangeHandler,
        onBlurChangeHandler: firstNameBlurChangeHandler,
    } = useInput()

    const {
        enteredValue: enteredLastName,
        isTouched: lastNameTouched,
        valueChangeHandler: lastNameValueChangeHandler,
        onBlurChangeHandler: lastNameBlurChangeHandler,
    } = useInput()

    const {
        enteredValue: enteredPhoneNumber,
        isTouched: phoneNumberTouched,
        valueChangeHandler: phoneNumberValueChangeHandler,
        onBlurChangeHandler: phoneNumberBlurChangeHandler,

    } = useInput()

    function personInfoHandler(event) {
        event.preventDefault();
        firstNameBlurChangeHandler();
        lastNameBlurChangeHandler();
        phoneNumberBlurChangeHandler();
        const collectedData = {
            id: props.item.title,
            title: props.item.title,
            date: props.item.date,
            firstName: enteredFirstName,
            lastName: enteredLastName,
            phonenumber: enteredPhoneNumber,
        };
        if (enteredFirstName.length === 0 || enteredLastName === 0 || enteredPhoneNumber.length < 10) {
            return;
        }
        if (props.onSaveOrder) {
            props.onSaveOrder(collectedData);
        }


        setSubmitted(true);
    }

    return (
        <Fragment>
            {isSubmitted && (
                <OrderedItem
                    data={props.orders}
                    onExit={props.onExit}
                />
            )}

            {!isSubmitted && (
                <form className={classes.admin_login} onSubmit={personInfoHandler}>
                    <label htmlFor="firstname">First Name:</label>
                    <input
                        id="firstname"
                        type="text"
                        value={enteredFirstName}
                        onChange={firstNameValueChangeHandler}
                        onBlur={firstNameBlurChangeHandler}
                    />

                    {enteredFirstName.length === 0 && firstNameTouched && <p style={{
                        color: "red",
                        marginLeft: "10%"
                    }}>First name can't be empty.</p>}

                    <label htmlFor="lastname">Last Name:</label>
                    <input
                        id="lastname"
                        type="text"
                        value={enteredLastName}
                        onChange={lastNameValueChangeHandler}
                        onBlur={lastNameBlurChangeHandler}
                    />

                    {enteredLastName.length === 0 && lastNameTouched && <p style={{
                        color: "red",
                        marginLeft: "10%"
                    }}>Last name can't be empty.</p>}

                    <label htmlFor="phonenumber">Phone Number:</label>
                    <input
                        id="phonenumber"
                        type="number"
                        value={enteredPhoneNumber}
                        onChange={phoneNumberValueChangeHandler}
                        onBlur={phoneNumberBlurChangeHandler}
                    />

                    {enteredPhoneNumber.length < 10 && phoneNumberTouched && <p style={{
                        color: "red",
                        marginLeft: "10%"
                    }}>Invalid phonenumber.</p>}

                    <div className={classes.btn_order}>
                        <button type="submit">Submit</button>
                        <button style={{ marginLeft: "10px" }} onClick={props.onExit}>Exit</button>
                    </div>
                </form>
            )}
        </Fragment>
    );
}

export default BookOrderForm;

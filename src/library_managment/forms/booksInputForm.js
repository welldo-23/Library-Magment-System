import React from "react";
import classes from "../Libray.module.css";
import useInput from "../Hooks/useInput";


function BookStore(props) {
    const {
        enteredValue: enteredTitle,
        isTouched: titleTouched,
        valueChangeHandler: titleValueChangeHandler,
        onBlurChangeHandler: titleBlurChangeHandler,
        resetHandler: titleRset
    } = useInput()

    const {
        enteredValue: enteredDescription,
        isTouched: descriptionTouched,
        valueChangeHandler: descriptionValueChangeHandler,
        onBlurChangeHandler: descriptionBlurChangeHandler,
        resetHandler: dateReset
    } = useInput()

    const {
        enteredValue: enteredDate,
        isTouched: dateTouched,
        valueChangeHandler: dateValueChangeHandler,
        onBlurChangeHandler: dateBlurChangeHandler,
        resetHandler: descriptionReset
    } = useInput()

    function bookAddHandler(event) {
        event.preventDefault();
        titleBlurChangeHandler();
        dateBlurChangeHandler();
        descriptionBlurChangeHandler();
        if (enteredDate.length === 0 || enteredTitle.length === 0 || enteredDescription.length === 0) {
            return;
        }
        const bookInformation = {
            title: enteredTitle,
            date: enteredDate,
            description: enteredDescription
        };
        props.onAdd(bookInformation);
        titleRset();
        dateReset();
        descriptionReset()


    }
    return (
        <form className={classes.admin_login} onSubmit={bookAddHandler}>
            <div>
                <label htmlFor="title">Book Title:</label>
                <input
                    type="text"
                    id="title"
                    value={enteredTitle}
                    onChange={titleValueChangeHandler}
                    onBlur={titleBlurChangeHandler} />
                {enteredTitle.length === 0 && titleTouched && <p style={{
                    color: "red",
                    marginLeft: "10%"
                }}>Title can't be empty.</p>}
                <label htmlFor="date">Edition Date:</label>
                <input
                    type="date"
                    id="date"
                    value={enteredDate}
                    onChange={dateValueChangeHandler}
                    onBlur={dateBlurChangeHandler} />
                {enteredDate.length === 0 && dateTouched && <p style={{
                    color: "red",
                    marginLeft: "10%"
                }}>Date can't be empty.</p>}
                <label htmlFor="kind">Discription:</label>
                <input
                    type="text"
                    id="kind"
                    value={enteredDescription}
                    onBlur={descriptionBlurChangeHandler}
                    onChange={descriptionValueChangeHandler} />
                {enteredDescription.length === 0 && descriptionTouched && <p style={{
                    color: "red",
                    marginLeft: "10%"
                }}>Description can't be empty.</p>}
            </div>
            <button type="submit">Add Book</button>
        </form>
    )
}

export default BookStore;
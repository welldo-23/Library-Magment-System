import React from "react";
import classes from "../Libray.module.css";


function FetchedItem(props) {

    function onOrderItemHandler() {
        const selectedItem = {
            title: props.title,
            date: props.date
        }
        props.onOrder(selectedItem)
        props.isorder();
        props.onHideOrder()
    }


    return (
        <div className={classes.book_info}>
            <div>
                <h3 style={{ margin: "0px" }}>{props.title}</h3>
                <h4 style={{ margin: "0px" }}>Edition:{props.date}</h4>
                <p style={{ margin: "0px" }}>{props.description}</p>
            </div>
            <button onClick={onOrderItemHandler}>Order</button>
        </div>
    )
}

export default FetchedItem;
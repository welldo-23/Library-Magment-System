
import React, { Fragment } from "react";
import classes from '../Libray.module.css'

function OrderedItem(props) {
    // const list = Array.isArray(props.data) ? props.data : []
    return (
        <Fragment>
            <div className={classes.order_item_wraper} >
                {props.data.length === 0 &&
                    <h1>there is no book ordered yet.</h1>
                }

                {props.data.map((book) => (
                    <div key={book.id} className={classes.order_item} >
                        <div className={classes.left} >
                            <h3>{book.title}</h3>
                            <h4>Edition:{book.date}</h4>
                        </div>

                        <div className={classes.right}>
                            <h3>Name:{book.firstName} {book.lastName}</h3>
                            <h4>tel:{book.phonenumber}</h4>
                        </div>
                    </div>
                ))}
                <button onClick={props.onExit}>
                    Exit
                </button>
            </div>
        </Fragment>
    );
}

export default OrderedItem;

import React, { Fragment } from "react";
import classes from "../Libray.module.css";


function NavBar(props) {

   


    return (
        <Fragment>
            
            <div className={classes.navWraper}>
               
                <h1>Libray Managment System</h1>
                
             {!props.showOrder && !props.signUp && <div className={classes.navbar}>
                <div on className={classes.nav_content}>
                    {!props.isClicked &&
                        <div style={{ display: 'flex' }}>
                            <button onClick={props.onClick}>Add Book</button>
                            <button onClick={props.onShowOrder}>orders</button>
                            <button onClick={props.onSignUp}>Sign Up</button>
                        </div>}
                    {props.isClicked && <button onClick={props.onlogin}>Log-Out</button>}
                </div>
                </div>}
            </div>
        </Fragment>
    )
}
export default NavBar;
import React from "react";
import classes from "../Libray.module.css";



function SearchBar(props) {
    
    function handleChange(e) {
        props.onSearch(e.target.value); // send search text to parent
    }

    return (
        <div className={classes.search_bar}>
            <input
                onChange={handleChange}
                type="text"
                placeholder="search book item" />


        </div>
    )
}
export default SearchBar;
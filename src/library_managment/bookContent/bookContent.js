// BooksContent.js
import React, { useState } from "react";
import classes from "../Libray.module.css";
import FetchedItem from "./fetchedItem";
import BookOrderForm from "../forms/bookOrderForm";
import SearchBar from "../forms/searchBar";

function BooksContent(props) {

    const [selectedItem, setSelectedItem] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    function onAddBookHandler(data) {
        setSelectedItem(data);
    }

    const filteredBooks = props.items.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    function onSaveOrderHandler(data) {
        props.onDataOrder(data)
        // setOrders((prev) => [...prev, data])
    }
    const showSearchBar = props.showsearchBar.isNClicked && props.showsearchBar.nshowOrder && props.showsearchBar.nOnSignUp && props.showsearchBar.isNOrdered;

    return (
        <div className={classes.book_content}>

            {showSearchBar && <SearchBar onSearch={setSearchTerm} showBar={props.showsearchBar} />}
            {props.isorder && <BookOrderForm
                onSaveOrder={onSaveOrderHandler}
                orders={props.orders}
                item={selectedItem}
                onExit={props.exit} />}

            {!props.isorder && (
                <div>
                    <div className={classes.available_book}>
                        <button onClick={props.onClick}>Available Books</button>
                    </div>

                    {!props.isLoading && props.items.length === 0 && (
                        <p style={{ textAlign: "center" }}>No Books loaded yet.</p>
                    )}

                    {props.isLoading && <p>loading...</p>}
                    {!filteredBooks && <p>no book found</p>}
                <div className={classes.book_list}>
                    {filteredBooks.map((book) => (
                        
                        <FetchedItem
                            onHideOrder={props.onHideOrder}
                            key={book.title}
                            isorder={props.onOrder}
                            onOrder={onAddBookHandler}
                            title={book.title}
                            date={book.date}
                            description={book.description}
                            />
                        
                    ))}
                </div>
                </div>
            )}
        </div>
    );
}

export default BooksContent;

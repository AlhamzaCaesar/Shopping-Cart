import Items from "./Items";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function ShoppingCart() {
    // the list of items actually in the cart
    const [items, setItems] = useState([
        { id: uuidv4(), name: "Item 1", price: 10.99 },
    ]);

    // the draft values currently typed into the inputs
    const [newItem, setNewItem] = useState({ name: "", price: "" });

    function handleAddClick() {
        if (!newItem.name.trim() || !newItem.price) return; // basic guard

        setItems((prev) => [
            ...prev,
            { id: uuidv4(), name: newItem.name, price: parseFloat(newItem.price) }
        ]);

        setNewItem({ name: "", price: "" }); // clear the inputs after adding
    }

    function handleDeleteItem(id) {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }

    const total = items.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gradient-to-br from-purple-100 to-purple-200 px-4 py-8">
            <div className="w-full max-w-sm sm:max-w-md bg-gradient-to-b from-purple-500 to-purple-600 rounded-2xl shadow-2xl shadow-purple-900/30 flex flex-col overflow-hidden">

                {/* HEADER */}
                <div className="flex flex-col justify-center items-center gap-3 px-5 pt-6 pb-4">
                    <h1 className="font-bold text-white text-xl sm:text-2xl tracking-tight">
                        Shopping Cart
                    </h1>

                    <div className="flex flex-row justify-between items-center gap-2 w-full">
                        <input
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            className="rounded-xl px-3 py-2 outline-none w-full text-sm shadow-inner focus:ring-2 focus:ring-purple-300 transition-shadow"
                            type="text"
                            placeholder="Add an item..."
                        />
                        <input
                            value={newItem.price}
                            onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                            className="rounded-xl px-3 py-2 outline-none w-full text-sm shadow-inner focus:ring-2 focus:ring-purple-300 transition-shadow"
                            type="number"
                            placeholder="Add a price..."
                        />
                        <button
                            onClick={handleAddClick}
                            className="shrink-0 rounded-xl text-white font-semibold text-sm bg-purple-800 px-4 py-2 shadow-lg shadow-purple-900/30 duration-300 hover:bg-purple-900 active:scale-95 transition-all"
                        >
                            Add
                        </button>
                    </div>
                </div>
                {/* //HEADER */}

                {/* BODY */}
                <div className="bg-purple-50/10 px-4 sm:px-5 py-3">
                    <div className="max-h-72 sm:max-h-96 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-purple-800 scrollbar-track-transparent">
                        <Items items={items} onDelete={handleDeleteItem} />
                    </div>
                </div>
                {/* //BODY */}

                {/* AMOUNT */}
                <div className="flex flex-row justify-between items-center px-5 py-4 border-t border-purple-400/40 bg-purple-700/30">
                    <h2 className="text-purple-100 text-sm sm:text-base font-medium">
                        Amount
                    </h2>
                    <span className="text-white text-lg sm:text-xl font-bold">
                        ${total.toFixed(2)}
                    </span>
                </div>
                {/* //AMOUNT */}

            </div>
        </div>
    );
}
import React, { useState, useEffect } from "react";
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

export default function AddListBtn({ SearchItem }) {
  const [lists, setlists] = useState([]);
  const [showinput, setShowinput] = useState(false);
  const [newlistname, Setnewlistname] = useState("");
  const [EditingId, setEditingId] = useState(null);
  const [EditingName, setEditingName] = useState("");

  // fetch lists from Firestore
  useEffect(() => {
    const fetchLists = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "lists"));
        const listsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setlists(listsData);
      } catch (error) {
        console.error("Error fetching lists:", error);
      }
    };
    fetchLists();
  }, []);

  // add new list
  const addlist = async () => {
    if (newlistname.trim() === "") return;
    const newList = { name: newlistname.trim(), icon: "🆕", icon2: "❌", icon3: "✏️", icon4: "💾" };
    try {
      const docRef = await addDoc(collection(db, "lists"), newList);
      setlists([...lists, { id: docRef.id, ...newList }]);
      Setnewlistname("");
      setShowinput(false);
    } catch (error) {
      console.error("Error adding list:", error);
    }
  };

  // delete list
  const deleteList = async (id) => {
    await deleteDoc(doc(db, "lists", id));
    setlists(prev => prev.filter(list => list.id !== id));
  };

  // edit list
  const EditList = (list) => {
    setEditingId(list.id);
    setEditingName(list.name);
  };

  const saveList = async (id) => {
    if (EditingName.trim() === "") return;
    await updateDoc(doc(db, "lists", id), { name: EditingName });
    setlists(prev => prev.map(list => list.id === id ? { ...list, name: EditingName } : list));
    setEditingId(null);
    setEditingName("");
  };

  // filter lists based on SearchItem
  const filteredItems = lists.filter(item =>
    !SearchItem || item.name?.toLowerCase().includes(SearchItem.toLowerCase())
  );

  return (
    <div className="p-4">
      <div className="space-y-2 w-full p-4 mb-4">
        {filteredItems.map(list => (
          <div key={list.id} className="flex items-center bg-white w-80 h-10 rounded hover:shadow-md mr-5 transition cursor-pointer">
            <div className="mr-2 text-xl m-3">{list.icon}</div>

            {EditingId === list.id ? (
              <>
                <input
                  className="text-black m-3 border border-gray-300 rounded px-2"
                  value={EditingName}
                  onChange={(e) => setEditingName(e.target.value)}
                />
                <div className="text-black m-3 hover:bg-blue-500 cursor-pointer" onClick={() => saveList(list.id)}>
                  {list.icon4}
                </div>
              </>
            ) : (
              <>
                <div className="text-black m-3">{list.name}</div>
                <div className="text-black m-3 hover:bg-blue-500 cursor-pointer" onClick={() => EditList(list)}>
                  {list.icon3}
                </div>
              </>
            )}

            <div onClick={() => deleteList(list.id)} className="text-black m-3 hover:bg-blue-500">{list.icon2}</div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex justify-center">
        {!showinput ? (
          <button
            onClick={() => setShowinput(true)}
            className="bg-blue-500 text-white w-60 h-11 rounded-full text-2xl flex items-center justify-center shadow-[0_0_20px_5px_rgba(59,130,246,0.7)] transition"
          >
            <img src="Add_icon.svg" className="w-6 h-6 invert brightness-0" alt="Add" />
          </button>
        ) : (
          <div className="flex items-center space-x-2 bg-white p-2 rounded shadow-lg">
            <input
              type="text"
              placeholder="New list name"
              className="flex-1 p-2 border rounded text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newlistname}
              onChange={(e) => Setnewlistname(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addlist()}
            />
            <button
              onClick={addlist}
              className="bg-blue-600 text-white hover:bg-blue-700 transition px-4 py-2 rounded"
            >
              ADD
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

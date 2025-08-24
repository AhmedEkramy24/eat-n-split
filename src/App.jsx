import { useState } from "react";
import Button from "./Components/Button";
import FormSplitBill from "./Components/FormSplitBill";
import FriendAddForm from "./Components/FriendAddForm";
import FriendsList from "./Components/FriendsList";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [openForm, setopenForm] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function handleToggle() {
    setopenForm(!openForm);
  }
  return (
    <>
      <div className="app">
        <div className="sidebar">
          <FriendsList
            friends={friends}
            setSelectedFriend={setSelectedFriend}
            selectedFriend={selectedFriend}
            setopenForm={setopenForm}
          />

          {openForm && <FriendAddForm setFriends={setFriends} />}

          <Button onClick={handleToggle}>
            {openForm ? "Close" : "Add friend"}
          </Button>
        </div>

        {selectedFriend && (
          <FormSplitBill
            selectedFriend={selectedFriend}
            setFriends={setFriends}
            setSelectedFriend={setSelectedFriend}
          />
        )}
      </div>
    </>
  );
}

export default App;

import React, { useState } from "react";
import Button from "./Button";

export default function FormSplitBill({
  selectedFriend,
  setFriends,
  setSelectedFriend,
}) {
  const [bill, setBill] = useState("");
  const [userPaid, setUserPaid] = useState("");
  const friendPaid = bill ? bill - userPaid : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();
    const value = whoIsPaying === "user" ? friendPaid : -userPaid;
    FormSplitBill(value);
    setSelectedFriend(null);
  }

  function FormSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <label>💰 Bill value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <label>🧍‍♂️ Your expense</label>
      <input
        type="text"
        value={userPaid}
        onChange={(e) =>
          setUserPaid(
            Number(e.target.value) > bill ? userPaid : Number(e.target.value)
          )
        }
      />
      <label>👫 {selectedFriend.name}'s expense</label>
      <input type="text" disabled value={friendPaid} />
      <label>🤑 Who is paying the bill</label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>
      <Button>Split Bill</Button>
    </form>
  );
}

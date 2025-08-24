import Button from "./Button";

export default function Friend({
  friend,
  setSelectedFriend,
  selectedFriend,
  setopenForm,
}) {
  const isSelected = selectedFriend?.id === friend.id;
  function handleSelectedFriend() {
    setSelectedFriend((pre) => (friend.id === pre?.id ? null : friend));
    setopenForm(false);
  }

  return (
    <li className={`${isSelected ? "selected" : ""}`}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>

      {friend.balance < 0 ? (
        <p className="red">
          You owe {friend.name} ${Math.abs(friend.balance)}
        </p>
      ) : friend.balance > 0 ? (
        <p className="green">
          {friend.name} owes you ${friend.balance}
        </p>
      ) : (
        <p className="gray">You and {friend.name} are even</p>
      )}
      <Button onClick={handleSelectedFriend}>
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
}

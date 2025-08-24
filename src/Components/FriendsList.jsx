import Friend from "./Friend";

export default function FriendsList({
  friends,
  setSelectedFriend,
  selectedFriend,
  setopenForm,
}) {
  return (
    <>
      <ul>
        {friends.map((friend) => (
          <Friend
            key={friend.id}
            friend={friend}
            setSelectedFriend={setSelectedFriend}
            selectedFriend={selectedFriend}
            setopenForm={setopenForm}
          />
        ))}
      </ul>
    </>
  );
}

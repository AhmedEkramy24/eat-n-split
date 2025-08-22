import Button from "./Button";

export default function FriendAddForm() {
  return (
    <>
      <form className="form-add-friend">
        <label style={{ textWrap: "nowrap" }}>👭 Friend name</label>
        <input type="text" />
        <label>🖼 Image URL</label>
        <input type="text" />
        <Button>Add friend</Button>
      </form>
    </>
  );
}

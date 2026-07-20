import Score from "./Score";

export default function Learner({ name, bio, scores }) {
  return (
    <div>
      <h1>Learner:</h1>
      <p>{name}</p>
      <p>{bio}</p>
      <Score scores={scores} />

      <hr />
    </div>
  );
}





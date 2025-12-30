import { useParams } from "react-router-dom";

export default function UserDetail() {
  const { id } = useParams();
  return <h1>User Detail for ID: {id}</h1>;
}

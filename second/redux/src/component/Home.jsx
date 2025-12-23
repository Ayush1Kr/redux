import React  from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../feature/userSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.app); 
  // 👆 adjust "app" if needed

  const handleClick = () => {
    dispatch(getUser());
  };

  return (
    <div>
      <button onClick={handleClick}>onClick</button>

      {loading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}

      {user.length > 0 &&
        user.map((u) => (
          <h1 key={u.id}>{u.name}</h1>
        ))}
    </div>
  );
};

export default Home;

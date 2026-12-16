import { useState } from "react";

export default function Player({ initialName, symbol, isActive, handleNameChange }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((prev) => !prev);

    if(isEditing) {
      handleNameChange(symbol, playerName)
    }
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  

  return (
    <li className={isActive ? 'active' : ''}>
      <span className='player'>
        {isEditing ? (
          <input
            type='text'
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
          />
        ) : (
          <>
            <span className='player-name'>{playerName}</span>
          </>
        )}
        <span className='player-symbol'>{symbol}</span>
      </span>
      <button onClick={() => handleEditClick()}>
        {isEditing ? "Save" : "Edit"}
      </button>
    </li>
  );
}

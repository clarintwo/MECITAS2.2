function Summary({ details }) {
  return (
    <div>
        <p><strong>I am <span style={{color:"violet"}}>{details.fullName}</span>,
            You were born on <span style={{color:"violet"}}>{details.birthdate}</span> 
            and you are <span style={{color:"violet"}}>{details.age}</span> years old.
            Long live and Prospher human being.</strong></p>
    </div>
  );
}

export default Summary;

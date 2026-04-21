import React from "react";

function Skills() {
  const skill1 = "HTML & CSS";
  const skill2 = "JavaScript";
  const skill3 = "React";

  return (
    <>
      <div className="flex flex-col items-start justify-start text-2xl bg-blue-300 h-fit w-1/4 px-4 py-8  m-10 rounded-md">
        <h2>Skills </h2>
        <ul>
          <li>{skill1}</li>
          <li>{skill2}</li>
          <li>{skill3}</li>
        </ul>
      </div>
    </>
  );
}

export default Skills;

import React from "react";
import { data } from "../data";

const Skills = () => {
  return (
    <div className="flex flex-wrap gap-3 w-full justify-center my-20">
      <h2 className="w-full text-center text-2xl font-bold mb-6">Skills</h2>
      {data.stack.map((skill) => {
        return (
          <span
            className="text-white bg-stone-900 py-2 px-8 rounded-lg"
            key={skill}
          >
            {skill}
          </span>
        );
      })}
    </div>
  );
};

export default Skills;

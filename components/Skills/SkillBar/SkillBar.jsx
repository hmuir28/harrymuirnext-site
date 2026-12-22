import React from 'react';
import styles from './SkillBar.module.css';

const SkillBar = ({ skills }) => (
  <ul className={styles.skills}>
    {skills.map((skill) => (
      <li key={skill.type} className={styles.skill}>
        {skill.type}
      </li>
    ))}
    </ul>
)

export default SkillBar;

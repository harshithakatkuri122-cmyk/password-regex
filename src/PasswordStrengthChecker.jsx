import { useState } from 'react';

export default function PasswordStrengthChecker() {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(null);

  // Regex patterns for validation
  const patterns = {
    length: /.{8,}/,          // At least 8 characters
    uppercase: /[A-Z]/,        // At least one uppercase letter
    lowercase: /[a-z]/,        // At least one lowercase letter
    number: /\d/,              // At least one digit
    special: /[!@#$%^&*()_+\-=\[\]{};:'",.<>?\/\\|`~]/  // Special character
  };

  // Calculate password strength
  const calculateStrength = (pwd) => {
    if (!pwd) return null;

    let score = 0;
    let checks = [];

    // Check each pattern
    if (patterns.length.test(pwd)) {
      score++;
      checks.push('Length ✓');
    } else {
      checks.push('Length ✗');
    }

    if (patterns.uppercase.test(pwd)) {
      score++;
      checks.push('Uppercase ✓');
    } else {
      checks.push('Uppercase ✗');
    }

    if (patterns.lowercase.test(pwd)) {
      score++;
      checks.push('Lowercase ✓');
    } else {
      checks.push('Lowercase ✗');
    }

    if (patterns.number.test(pwd)) {
      score++;
      checks.push('Number ✓');
    } else {
      checks.push('Number ✗');
    }

    if (patterns.special.test(pwd)) {
      score++;
      checks.push('Special ✓');
    } else {
      checks.push('Special ✗');
    }

    // Determine strength level
    let level = '';
    if (score <= 2) level = 'Weak';
    else if (score <= 3) level = 'Fair';
    else if (score <= 4) level = 'Good';
    else level = 'Strong';

    return { level, score, checks };
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    setStrength(calculateStrength(pwd));
  };

  return (
    <div>
      <h1>Password Strength Checker</h1>
      
      <div>
        <label>
          Enter Password:
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Type your password"
          />
        </label>
      </div>

      {strength && (
        <div>
          <h2>Strength: {strength.level}</h2>
          <p>Score: {strength.score} / 5</p>
          <ul>
            {strength.checks.map((check, index) => (
              <li key={index}>{check}</li>
            ))}
          </ul>
        </div>
      )}

      {!password && <p>Enter a password to check its strength</p>}
    </div>
  );
}

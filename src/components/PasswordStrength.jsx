export default function PasswordStrength({ password }) {
  if (!password) return null;

  const getStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 10) score++;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const score = getStrength(password);
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const classes = ['', 'weak', 'fair', 'good', 'strong'];

  return (
    <div>
      <div className="strength-bar">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`strength-seg ${i < score ? classes[score] : ''}`}
          />
        ))}
      </div>
      {score > 0 && (
        <div className="strength-label">{labels[score]} password</div>
      )}
    </div>
  );
}

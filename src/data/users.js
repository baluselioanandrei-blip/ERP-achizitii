// Fake user accounts until there is a backend (docs/specs/login.md).
// These two demo passwords are public and protect nothing: the owner allowed
// them as an exception to hard rule 4 (docs/hard-rules.md). Remove this file
// when real authentication exists.
export const users = [
  { id: 1, name: 'Andrei B.', email: 'admin@example.com', password: 'admin1234', role: 'Admin' },
  { id: 2, name: 'Maria D.', email: 'user@example.com', password: 'user1234', role: 'Requester' },
]

export async function POST(req) {
  const { name, email, password, role } = await req.json();

 
  const checkRes = await fetch(`http://localhost:4000/users?email=${email}`, { cache: 'no-store' });
  const existingUsers = await checkRes.json();

  if (existingUsers.length > 0) {
    return Response.json({ error: "User with this email already exists" }, { status: 400 });
  }

  const response = await fetch('http://localhost:4000/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role })
  });
  
  const user = await response.json();

  return Response.json({ user });
}
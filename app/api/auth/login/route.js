export async function POST(req) {
  const { email, password } = await req.json();

  const response = await fetch(`http://localhost:4000/users?email=${email}`, { cache: "no-store" });
  const users = await response.json();

  const user = users.find(u => u.password === password);

  if (!user) {
    return Response.json({ message: "Invalid credentials" }, { status: 401 });
  }

  return Response.json({ user });
}
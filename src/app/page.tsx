import { auth0 } from "../../lib/auth0";

export default async function Home() {
  const session = await auth0.getSession();
  return (
    <div>
      moshi mosh assholes
      <div>
        {(!session) ? <div>
          <a href="/auth/login?screen_hint=signup">Sign up</a>
          <a href="/auth/login">Log in</a>
        </div> : <div>
          <h1>Welcome, {session.user.name}</h1>
          <a href="/auth/logout">LogOut</a>
        </div>}
      </div>
    </div>
  );
}

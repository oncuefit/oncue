import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { buttonSecondary, sizeSmall } from "@/components/styles";
import { ACCESS_COOKIE, fetchSignups } from "@/lib/admin/auth";

import { signOut } from "./actions";
import { WaitlistTable } from "./waitlist-table";

export default async function AdminHome() {
  const access = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!access) redirect("/admin/login");

  const result = await fetchSignups(access);
  if (result.status === "signed_out") redirect("/admin/login");

  const signOutButton = (
    <form action={signOut}>
      <button type="submit" className={`${buttonSecondary} ${sizeSmall}`}>
        Log out
      </button>
    </form>
  );

  if (result.status !== "ok") {
    return (
      <main className="mx-auto mt-16 max-w-[30rem] text-center">
        <h1 className="font-display text-h1 text-navy">
          {result.status === "not_admin" ? "No access" : "Something went wrong"}
        </h1>
        <p className="mt-3 text-navy-muted">
          {result.status === "not_admin"
            ? "This account isn’t on the admin list. Log in with a founder account."
            : "We couldn’t load the waitlist just now. Refresh the page in a minute."}
        </p>
        <div className="mt-6 flex justify-center">{signOutButton}</div>
      </main>
    );
  }

  return <WaitlistTable rows={result.rows} joinedThisWeek={result.joinedThisWeek} year={result.year} signOut={signOutButton} />;
}

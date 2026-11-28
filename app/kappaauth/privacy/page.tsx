import type { Metadata } from "next";

// Unlisted: not linked from the site or in the sitemap, and not indexed. It exists to be linked directly (Microsoft /
// Mojang app review for the KappaAuth Minecraft mod).
export const metadata: Metadata = {
  title: "KappaAuth Privacy Statement",
  description:
    "Privacy statement for KappaAuth, a Minecraft mod for signing in to and switching between your own Microsoft accounts.",
  robots: { index: false, follow: false },
};

const code = "rounded bg-white/10 px-1 py-0.5 font-mono text-[0.9em]";

export default function KappaAuthPrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">KappaAuth Privacy Statement</h1>
      <p className="mt-2 text-sm opacity-70">Last updated: November 28, 2026</p>

      <div className="mt-8 space-y-6">
        <section>
          <h2 className="text-xl font-semibold">Summary</h2>
          <p className="mt-2">
            KappaAuth is a Minecraft mod that signs you in to your own Microsoft
            account inside the game and lets you switch between your own
            accounts. It keeps your sign-in only on your computer, talks only
            to Microsoft and Mojang, and has no analytics or tracking.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">What it stores, and where</h2>
          <p className="mt-2">
            For each account you add, KappaAuth stores its Minecraft name, UUID
            and skin address, and the sign-in tokens Microsoft and Minecraft
            issue for it. These are kept only on your computer, in one file per
            game folder under <code className={code}>%LOCALAPPDATA%\KappaAuth\</code>,
            encrypted by Windows for your Windows user (DPAPI).
          </p>
          <p className="mt-2">
            Your password is never typed into the game or seen by KappaAuth:
            you sign in on Microsoft&apos;s own web page.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">What it sends, and to whom</h2>
          <p className="mt-2">
            Only to Microsoft and Mojang&apos;s own services, and only what
            signing in needs:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>
              <code className={code}>login.microsoftonline.com</code>: Microsoft
              sign-in
            </li>
            <li>
              <code className={code}>user.auth.xboxlive.com</code> and{" "}
              <code className={code}>xsts.auth.xboxlive.com</code>: Xbox Live
              sign-in
            </li>
            <li>
              <code className={code}>api.minecraftservices.com</code>: your
              Minecraft token, profile and game ownership
            </li>
            <li>
              Mojang&apos;s session server when you join a server, and
              Mojang&apos;s texture server for skins, exactly as the game
              itself does
            </li>
          </ul>
          <p className="mt-2">
            Nothing is sent to the author or anyone else.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Deleting your data</h2>
          <p className="mt-2">
            Remove an account in the game (Manage Accounts, Remove) and it is
            deleted from your computer. Deleting the{" "}
            <code className={code}>%LOCALAPPDATA%\KappaAuth\</code> folder
            deletes every saved account. To revoke KappaAuth&apos;s access on
            Microsoft&apos;s side, remove it at{" "}
            <a
              className="underline"
              href="https://account.live.com/consent/Manage"
              rel="noopener noreferrer"
            >
              account.live.com/consent/Manage
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Contact</h2>
          <p className="mt-2">
            Questions about this statement: gabecurran01@gmail.com
          </p>
        </section>
      </div>
    </main>
  );
}

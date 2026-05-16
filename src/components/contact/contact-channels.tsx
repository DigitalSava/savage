import Link from "next/link";

import { contactChannels } from "@/data/contact";

export function ContactChannels() {
  return (
    <div className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:max-w-2xl">
      {contactChannels.map((channel) => (
        <article className="bg-black p-5" key={channel.title}>
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-600">
            {channel.title}
          </p>
          <Link
            className="mt-4 inline-flex text-sm text-zinc-300 outline-none transition-colors hover:text-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
            href={channel.href}
          >
            {channel.value}
          </Link>
        </article>
      ))}
    </div>
  );
}

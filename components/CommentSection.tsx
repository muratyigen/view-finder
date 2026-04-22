"use client";

import { useState, useTransition } from "react";
import { Send } from "lucide-react";
import Avatar from "./Avatar";
import { addComment } from "@/app/actions";

export type DbComment = {
  id: string;
  body: string;
  created_at: string;
  parent_id: string | null;
  author: { id: string; handle: string; name: string; avatar_url: string | null } | null;
};

export default function CommentSection({
  photoId,
  comments: initial,
}: {
  photoId: string;
  comments: DbComment[];
}) {
  const [comments, setComments] = useState(initial);
  const [draft, setDraft] = useState("");
  const [, startTransition] = useTransition();

  const topLevel = comments.filter((c) => !c.parent_id);
  const replies = comments.filter((c) => c.parent_id);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    const body = draft.trim();
    const optimistic: DbComment = {
      id: `local-${Date.now()}`,
      body,
      created_at: new Date().toISOString(),
      parent_id: null,
      author: null,
    };
    setComments((c) => [...c, optimistic]);
    setDraft("");
    startTransition(() => {
      addComment(photoId, body).catch(() => {
        setComments((c) => c.filter((x) => x.id !== optimistic.id));
      });
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {topLevel.map((c) => {
        const commentReplies = replies.filter((r) => r.parent_id === c.id);
        return (
          <div key={c.id} className="flex gap-3">
            <Avatar
              src={c.author?.avatar_url}
              name={c.author?.name ?? "?"}
              size={28}
              className="shrink-0 mt-0.5"
            />
            <div className="flex-1 rounded-xl bg-ink-3 px-3 py-2.5">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-xs font-semibold text-bone">
                  @{c.author?.handle ?? "anonymous"}
                </span>
                <span className="text-[10px] text-bone-faint">
                  {new Date(c.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-bone-dim leading-relaxed">{c.body}</p>

              {commentReplies.length > 0 && (
                <div className="mt-3 flex flex-col gap-2 border-l-2 border-ink-4 pl-3">
                  {commentReplies.map((r) => (
                    <div key={r.id}>
                      <span className="text-xs font-semibold text-bone">
                        @{r.author?.handle ?? "anonymous"}{" "}
                      </span>
                      <span className="text-xs text-bone-dim">{r.body}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}

      <form onSubmit={submit} className="flex items-center gap-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a comment…"
          className="flex-1 rounded-xl border border-ink-4 bg-ink-2 px-4 py-2.5 text-sm text-bone placeholder-bone-faint outline-none focus:border-coral transition"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coral text-white transition hover:bg-coral-soft disabled:opacity-40"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}

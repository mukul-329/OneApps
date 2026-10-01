"use client";

import { useTransition } from "react";
import { toggleFavorite } from "../app/actions";

type FavoriteButtonProps = { slug: string; isFavorite: boolean };

export function FavoriteButton({ slug, isFavorite }: FavoriteButtonProps) {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      className={isFavorite ? "favorite-button is-favorite" : "favorite-button"}
      type="button"
      aria-pressed={isFavorite}
      disabled={isPending}
      onClick={() => startTransition(() => toggleFavorite(slug))}
    >
      {isFavorite ? "Saved" : "Save"}
    </button>
  );
}

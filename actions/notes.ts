"use server";

import { today } from "@/lib/dates";
import { removeNote, saveNewNote, saveNote } from "@/lib/db/notes";
import { readText } from "@/lib/forms";
import { showChanges } from "@/lib/show-changes";

export async function addNote(studentId: number, form: FormData) {
  const text = readText(form, "text");
  if (!text) return "notes";
  const id = await saveNewNote(studentId, today(), text);
  showChanges();
  return `note-${id}`;
}

export async function editNote(noteId: number, form: FormData) {
  const text = readText(form, "text");
  if (text) await saveNote(noteId, text);
  showChanges();
  return `note-${noteId}`;
}

export async function deleteNote(noteId: number) {
  await removeNote(noteId);
  showChanges();
  return "notes";
}

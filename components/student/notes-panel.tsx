import { addNote, deleteNote, editNote } from "@/actions/notes";
import { DeleteButton } from "@/components/student/delete-button";
import { FormDisclosure } from "@/components/student/form-disclosure";
import { NoteField } from "@/components/student/note-field";
import { Panel } from "@/components/student/panel";
import { PanelRow } from "@/components/student/panel-row";
import { shortDate } from "@/lib/dates";
import type { Note } from "@/lib/types";

type NotesPanelProps = { studentId: number; notes: Note[] };

export function NotesPanel({ studentId, notes }: NotesPanelProps) {
  return (
    <Panel id="notes" title="My notes">
      {notes.length === 0 && <p>No notes yet.</p>}
      <ul>
        {notes.map(({ id, writtenOn, text }) => (
          <PanelRow key={id} id={`note-${id}`} columns="">
            <p className="pr-10 text-quiet">{shortDate(writtenOn)}</p>
            <p className="text-base wrap-anywhere whitespace-pre-line">{text}</p>
            <FormDisclosure
              label={
                <>
                  Edit<span className="sr-only">: note from {shortDate(writtenOn)}</span>
                </>
              }
              action={editNote.bind(null, id)}
              deleteButton={
                <DeleteButton
                  question="Delete this note?"
                  action={deleteNote.bind(null, id)}
                />
              }
            >
              <NoteField text={text} />
            </FormDisclosure>
          </PanelRow>
        ))}
      </ul>
      <FormDisclosure label="Add a note" action={addNote.bind(null, studentId)}>
        <NoteField />
      </FormDisclosure>
    </Panel>
  );
}

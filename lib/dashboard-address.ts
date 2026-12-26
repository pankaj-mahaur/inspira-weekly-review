import type { CheckedStudent } from "@/lib/checks";

/** The address of the dashboard, such as "/?stage=Writing&view=todos". */
export function dashboardAddress(params: URLSearchParams) {
  return params.size ? `/?${params}` : "/";
}

type Findable = Pick<CheckedStudent, "name" | "group" | "stage">;

/** Is this student one of those that the address asks for? */
export function isShown({ name, group, stage }: Findable, params: URLSearchParams) {
  const search = (params.get("q") ?? "").trim().toLowerCase();
  return (
    (params.get("group") ?? group) === group &&
    (params.get("stage") ?? stage) === stage &&
    name.toLowerCase().includes(search)
  );
}

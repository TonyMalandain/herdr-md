// Ctrl-click (Cmd-click on macOS) on a markdown path in a terminal shows it in the
// viewer. Herdr calls this for paths matching mod.json's link_handlers rule; it runs
// without a view. Paths on another machine are passed on: the viewer's remote mode
// needs props.machine and a pane to open from, which a click doesn't give yet.
import { run, panes, setShared } from "herdr";

export function handleLink({ link, source }) {
  if (link.kind !== "file" || !link.path || source.machine) return "pass";
  const file = link.path;
  const viewers = panes().filter(p => p.mod === "herdr-md" && p.tab === source.tab);
  if (viewers.length === 1) {
    setShared("herdr-md.open", { file });   // the tab's viewer shows it in place; Backspace goes back
    run("herdr-md.open");
  } else {
    run("pane.split", { direction: "right", pane: source.pane ?? undefined, mod: "herdr-md", props: { file } });
  }
  return "handled";
}

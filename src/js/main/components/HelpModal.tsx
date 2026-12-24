import { useEffect, useRef } from "react";

type Topic = { title: string; items: string[] };

/** One block per tab, in tab order. */
const TOPICS: Topic[] = [
  {
    title: "Twixtor",
    items: [
      "Analyze: select a layer. Repeated frames are found and cut out with time remapping. Turn on Detect Small Movement for footage that barely moves.",
      "Del KF: removes the selected time-remap keyframes and closes the gap.",
      "Align: halves the layer speed and snaps every time-remap key to a whole frame.",
      "Auto Twixtor: press .ffx once and pick a preset saved from the Twixtor plugin. Then select layers and press Easy Ease or a graph. The numbers move the last keyframe earlier or later by that many frames.",
    ],
  },
  {
    title: "Graph",
    items: [
      "Select keyframes in the timeline, shape the curve with the two handles and press APPLY.",
      "★ saves the current curve. Right-click a curve in Favorites to delete it.",
    ],
  },
  {
    title: "Presets",
    items: [
      "Press + and choose the folder with your .ffx files. Its subfolders appear in the Folder list.",
      "Apply decides where the preset goes: a new adjustment layer, a new solid or the selected layer. Time sets the length of the new layer.",
      "Save opens the After Effects dialog for the selected properties.",
    ],
  },
  {
    title: "Render",
    items: [
      "Choose an output module template. ★ keeps it at the top of the list, ⟳ reads the list again.",
      "Selected layers render on their own. With nothing selected the whole composition renders.",
      "Render to specific folder switches on the three saved destinations.",
      "Remove Unused Footage and Organize work on the whole project.",
    ],
  },
  {
    title: "Library",
    items: [
      "Press + to add a root folder, then click a file to import it into the open composition.",
      "The arrow on a folder imports every image sequence inside it, end to end from the playhead.",
      "Set a cache folder to open large folders faster. ✕ hides items from the panel; files on disk are not touched.",
    ],
  },
  {
    title: "Settings",
    items: [
      "Save Theme, then click a slot, stores the current look. Clicking a slot loads it.",
      "Layer Clr is the label colour for layers created by Presets. Prefix is the file name used by Render.",
    ],
  },
];

/** Built-in guide. Closes on Escape, on the backdrop and on the button. */
export const HelpModal = ({ onClose }: { onClose: () => void }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="help-backdrop" onClick={onClose}>
      <div
        className="help-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Help"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="help-head">
          <h3>Help</h3>
          <button
            ref={closeRef}
            className="outline-btn pop-anim"
            onClick={onClose}
            aria-label="Close help"
          >
            ✕
          </button>
        </div>
        <div className="help-body">
          {TOPICS.map((topic) => (
            <section key={topic.title}>
              <h4>{topic.title}</h4>
              <ul>
                {topic.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

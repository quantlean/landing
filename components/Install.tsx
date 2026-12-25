import { INSTALL_COMMAND } from "@/data/links";
import CopyButton from "./CopyButton";

export default function Install() {
  return (
    <div className="install">
      <code>{INSTALL_COMMAND}</code>
      <CopyButton text={INSTALL_COMMAND} />
    </div>
  );
}

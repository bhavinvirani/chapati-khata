import { cap } from "../lib/util";
import { IcDownload, IcGear, IcRefresh, Roti } from "./icons";

interface Props {
  loading: boolean;
  userName: string;
  onExport: () => void;
  onRefresh: () => void;
  onUserClick: () => void;
  onSettingsClick: () => void;
}

export function Header({
  loading,
  userName,
  onExport,
  onRefresh,
  onUserClick,
  onSettingsClick,
}: Props) {
  return (
    <header className="hdr">
      <div className="brand">
        <Roti size={26} />
        <div>
          <div className="brand-name">Chapati Khata</div>
        </div>
      </div>
      <div className="hdr-r">
        <button className="icon-btn" onClick={onSettingsClick} aria-label="Settings">
          <IcGear className="ic" />
        </button>
        <button className="icon-btn" onClick={onExport} aria-label="Download backup">
          <IcDownload className="ic" />
        </button>
        <button className="icon-btn" onClick={onRefresh} aria-label="Refresh" disabled={loading}>
          <IcRefresh className={"ic" + (loading ? " spin" : "")} />
        </button>
        <button className="who" onClick={onUserClick}>
          {cap(userName)}
        </button>
      </div>
    </header>
  );
}

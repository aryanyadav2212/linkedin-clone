import {
  Bookmark,
  Users,
  Newspaper,
  Calendar,
} from "lucide-react";

import { SettingItem } from "./SettingItem.tsx";

export function Settings() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-3">

      <SettingItem
        title="Saved Items"
        Icon={Bookmark}
      />

      <SettingItem
        title="Groups"
        Icon={Users}
      />

      <SettingItem
        title="Newsletters"
        Icon={Newspaper}
      />

      <SettingItem
        title="Events"
        Icon={Calendar}
      />

    </div>
  );
}
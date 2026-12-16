import { Camera, Code, Home, Mail, Music, Settings } from "lucide-react";
import { Dock, DockItem } from "@/registry/brave/dock";

export default function DockDemo() {
  return (
    <Dock>
      <DockItem label="Home"><Home /></DockItem>
      <DockItem label="Code"><Code /></DockItem>
      <DockItem label="Music"><Music /></DockItem>
      <DockItem label="Photos"><Camera /></DockItem>
      <DockItem label="Mail"><Mail /></DockItem>
      <DockItem label="Settings"><Settings /></DockItem>
    </Dock>
  );
}

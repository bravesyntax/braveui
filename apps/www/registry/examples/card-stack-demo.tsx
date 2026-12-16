import { CardStack } from "@/registry/brave/card-stack";

const notes = [
  { id: 1, who: "Design", text: "New hero section is ready for review. Check the staging link." },
  { id: 2, who: "Engineering", text: "Lighthouse score is back to 100 after the image fix." },
  { id: 3, who: "Client", text: "Approved! Let's go live on Monday." },
  { id: 4, who: "Support", text: "Docs and handover walkthrough delivered." },
];

export default function CardStackDemo() {
  return (
    <div className="pt-12">
      <CardStack
        items={notes.map((n) => ({
          id: n.id,
          content: (
            <>
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-500">{n.who}</p>
              <p className="mt-3 text-lg font-medium leading-snug">{n.text}</p>
              <p className="mt-auto text-xs text-muted-foreground">Click the top card to shuffle</p>
            </>
          ),
        }))}
      />
    </div>
  );
}

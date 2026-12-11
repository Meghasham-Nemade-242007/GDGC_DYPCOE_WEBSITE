import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

function HoverCard({ ...props }) {
    return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />;
}

function HoverCardTrigger({ ...props }) {
    return (
        <HoverCardPrimitive.Trigger
            data-slot="hover-card-trigger"
            {...props}
        />
    );
}

function HoverCardContent({ ...props }) {
    return (
        <HoverCardPrimitive.Content
            data-slot="hover-card-content"
            {...props}
        />
    );
}

function HoverCardPortal({ ...props }) {
    return <HoverCardPrimitive.Portal data-slot="hover-card-portal" {...props} />;
}

export {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
    HoverCardPortal,
};

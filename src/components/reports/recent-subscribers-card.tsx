import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { subscribers } from "@/lib/data"

export function RecentSubscribersCard() {
    const recentSubscribers = subscribers.slice(0, 5);

    return (
        <Card>
            <CardHeader>
                <CardTitle>المشتركون الجدد</CardTitle>
                <CardDescription>آخر 5 مشتركين انضموا للنظام.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {recentSubscribers.map(subscriber => (
                        <div className="flex items-center" key={subscriber.id}>
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={`https://i.pravatar.cc/40?u=${subscriber.id}`} alt="Avatar" />
                                <AvatarFallback>{subscriber.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="mr-4 space-y-1">
                                <p className="text-sm font-medium leading-none">{subscriber.name}</p>
                                <p className="text-sm text-muted-foreground">{subscriber.meterNumber}</p>
                            </div>
                            <div className="ml-auto font-medium">{subscriber.lastReadingDate}</div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
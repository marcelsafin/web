"use client";

// import { useQuery } from "convex/react";
// import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";

// Mock data for initial render (until Convex is connected)
const MOCK_TERMS = [
  {
    _id: "1",
    term: "Circuit Breaker",
    definition: "A design pattern used to detect failures and encapsulate the logic of preventing a failure from constantly recurring during maintenance, temporary external system failure, or unexpected system difficulties.",
    category: "Architecture",
    enterpriseContext: "Used in microservices to prevent cascading failures when a downstream service (e.g., Payment Gateway) is unresponsive.",
    difficulty: "Intermediate"
  },
  {
    _id: "2",
    term: "Idempotency",
    definition: "A property of certain operations in mathematics and computer science whereby they can be applied multiple times without changing the result beyond the initial application.",
    category: "Backend",
    enterpriseContext: "Crucial for API design, ensuring that retrying a failed payment request doesn't charge the customer twice.",
    difficulty: "Advanced"
  }
];

export default function Home() {
  // Uncomment these lines after running `npx convex dev` and `npx convex codegen`
  // const terms = useQuery(api.terms.getTerms);
  const terms = MOCK_TERMS; 
  
  const { isSignedIn } = useUser();

  return (
    <div className="min-h-screen bg-background p-8 font-sans">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-md"></div>
            <h1 className="text-2xl font-bold tracking-tight">Grossist AI</h1>
        </div>
        <div>
            {isSignedIn ? (
                <UserButton />
            ) : (
                <SignInButton mode="modal">
                    <Button>Sign In</Button>
                </SignInButton>
            )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto space-y-12">
        <section className="text-center space-y-6 py-12">
           <h2 className="text-4xl font-extrabold lg:text-6xl tracking-tight text-foreground/90">
             Master Enterprise <span className="text-primary">Terminology</span>
           </h2>
           <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
             Daily training on technical terms, best practices, and architecture patterns for the modern engineer.
           </p>
           <div className="flex justify-center gap-4">
               <Button size="lg" className="font-semibold">Start Learning</Button>
               <Button variant="outline" size="lg">Browse Dictionary</Button>
           </div>
        </section>

        <section>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold">Terms of the Day</h3>
                <span className="text-sm text-muted-foreground">Updated daily</span>
            </div>
            
            {!terms ? (
                <div>Loading...</div>
            ) : terms.length === 0 ? (
                <Card>
                    <CardContent className="pt-6">
                        <p>No terms available yet.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {terms.map((term: any) => (
                        <Card key={term._id} className="flex flex-col h-full hover:shadow-md transition-shadow duration-200">
                            <CardHeader>
                                <div className="flex justify-between items-start gap-4">
                                    <CardTitle className="text-xl">{term.term}</CardTitle>
                                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                                        {term.category}
                                    </span>
                                </div>
                                <CardDescription>{term.difficulty}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4 flex-grow">
                                <div>
                                    <h4 className="text-sm font-semibold text-foreground/80 mb-1">Definition</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{term.definition}</p>
                                </div>
                                {term.enterpriseContext && (
                                    <div className="bg-muted/50 p-3 rounded-md border">
                                        <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Enterprise Context</h4>
                                        <p className="text-sm italic text-muted-foreground">{term.enterpriseContext}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </section>
      </main>
    </div>
  );
}

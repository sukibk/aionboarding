"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Target, Heart, ChevronRight, ChevronLeft, Loader2 } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { Progress } from "~/components/ui/progress";
import { Badge } from "~/components/ui/badge";
import { api } from "~/trpc/react";
import { toast } from "sonner";

const goals = [
	{ id: "learn-new-skills", label: "Learn New Skills", icon: "📚", desc: "Expand your knowledge" },
	{ id: "build-projects", label: "Build Projects", icon: "🛠️", desc: "Create something amazing" },
	{ id: "grow-career", label: "Grow Career", icon: "📈", desc: "Advance professionally" },
	{ id: "network", label: "Network", icon: "🤝", desc: "Connect with others" },
	{ id: "earn-money", label: "Earn Money", icon: "💰", desc: "Monetize your skills" },
	{ id: "contribute", label: "Contribute", icon: "🌟", desc: "Give back to community" },
];

const interests = [
	{ id: "web-development", label: "Web Development", icon: "🌐" },
	{ id: "mobile-apps", label: "Mobile Apps", icon: "📱" },
	{ id: "ai-ml", label: "AI & Machine Learning", icon: "🤖" },
	{ id: "design", label: "Design", icon: "🎨" },
	{ id: "data-science", label: "Data Science", icon: "📊" },
	{ id: "devops", label: "DevOps", icon: "⚙️" },
	{ id: "blockchain", label: "Blockchain", icon: "⛓️" },
	{ id: "cybersecurity", label: "Cybersecurity", icon: "🔒" },
	{ id: "cloud", label: "Cloud Computing", icon: "☁️" },
	{ id: "game-dev", label: "Game Development", icon: "🎮" },
];

export default function OnboardingStep2() {
	const router = useRouter();
	const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
	const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

	const saveStepTwo = api.onboarding.saveStepTwo.useMutation({
		onSuccess: () => {
			toast.success("Onboarding complete! Check your email.");
			router.push("/onboarding/success");
		},
		onError: (error) => {
			toast.error(error.message || "Failed to complete onboarding");
		},
	});

	const toggleGoal = (goalId: string) => {
		setSelectedGoals((prev) =>
			prev.includes(goalId)
				? prev.filter((id) => id !== goalId)
				: [...prev, goalId]
		);
	};

	const toggleInterest = (interestId: string) => {
		setSelectedInterests((prev) =>
			prev.includes(interestId)
				? prev.filter((id) => id !== interestId)
				: [...prev, interestId]
		);
	};

	const handleComplete = () => {
		if (selectedGoals.length === 0) {
			toast.error("Please select at least one goal");
			return;
		}
		if (selectedInterests.length === 0) {
			toast.error("Please select at least one interest");
			return;
		}

		saveStepTwo.mutate({
			goals: selectedGoals,
			interests: selectedInterests,
		});
	};

	return (
		<main className="relative min-h-screen bg-linear-to-br from-slate-50 via-purple-50 to-indigo-100 dark:from-slate-950 dark:via-purple-950 dark:to-indigo-950">
			{/* Animated background */}
			<div className="pointer-events-none absolute inset-0">
				<div className="absolute left-1/3 top-20 h-96 w-96 animate-pulse rounded-full bg-purple-400/20 blur-3xl dark:bg-purple-600/10" />
				<div className="absolute bottom-20 right-1/3 h-96 w-96 animate-pulse rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/10" style={{ animationDelay: "1.5s" }} />
			</div>

			{/* Header */}
			<header className="container relative mx-auto px-4 py-6">
				<div className="flex items-center gap-2">
					<Sparkles className="h-8 w-8 text-purple-600 dark:text-purple-400" />
					<span className="bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text font-bold text-2xl text-transparent dark:from-purple-400 dark:to-indigo-400">
						AI Onboarding
					</span>
				</div>
			</header>

			{/* Progress Bar */}
			<div className="container relative mx-auto px-4 py-4">
				<div className="mx-auto max-w-2xl">
					<div className="mb-2 flex items-center justify-between text-sm">
						<span className="text-muted-foreground">Step 2 of 2</span>
						<span className="font-medium">100% Complete</span>
					</div>
					<Progress value={100} className="h-2" />
				</div>
			</div>

			{/* Main Content */}
			<div className="container relative mx-auto px-4 py-8">
				<div className="mx-auto max-w-4xl">
					{/* Title Section */}
					<div className="mb-12 text-center">
						<Badge className="mb-4 border-purple-200 bg-purple-100 text-purple-700 dark:border-purple-800 dark:bg-purple-900/50 dark:text-purple-300">
							<Target className="mr-2 h-3 w-3" />
							Your Goals & Interests
						</Badge>
						<h1 className="mb-4 font-bold text-4xl md:text-5xl">
							What Are You Hoping To Achieve?
						</h1>
						<p className="text-muted-foreground text-lg">
							Select your goals and interests to get personalized AI-powered recommendations
						</p>
					</div>

					{/* Goals Selection */}
					<div className="mb-12">
						<h2 className="mb-6 flex items-center gap-2 font-semibold text-2xl">
							<Target className="h-6 w-6 text-purple-600 dark:text-purple-400" />
							What are your goals?
							<span className="text-muted-foreground text-sm font-normal">
								(Select at least one)
							</span>
						</h2>
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{goals.map((goal) => (
								<Card
									key={goal.id}
									className={`group cursor-pointer border-2 p-6 transition-all hover:shadow-lg ${
										selectedGoals.includes(goal.id)
											? "border-purple-500 bg-purple-50 shadow-lg dark:bg-purple-950/50"
											: "hover:border-purple-200 dark:hover:border-purple-800"
									}`}
									onClick={() => toggleGoal(goal.id)}
								>
									<div className="mb-3 text-4xl">{goal.icon}</div>
									<h3 className="mb-1 font-semibold text-lg">{goal.label}</h3>
									<p className="text-muted-foreground text-sm">{goal.desc}</p>
								</Card>
							))}
						</div>
						{selectedGoals.length > 0 && (
							<p className="mt-4 text-center text-muted-foreground text-sm">
								{selectedGoals.length} goal{selectedGoals.length !== 1 ? "s" : ""} selected
							</p>
						)}
					</div>

					{/* Interests Selection */}
					<div className="mb-12">
						<h2 className="mb-6 flex items-center gap-2 font-semibold text-2xl">
							<Heart className="h-6 w-6 text-purple-600 dark:text-purple-400" />
							What interests you?
							<span className="text-muted-foreground text-sm font-normal">
								(Select at least one)
							</span>
						</h2>
						<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
							{interests.map((interest) => (
								<Card
									key={interest.id}
									className={`group cursor-pointer border-2 p-4 transition-all hover:shadow-lg ${
										selectedInterests.includes(interest.id)
											? "border-purple-500 bg-purple-50 shadow-lg dark:bg-purple-950/50"
											: "hover:border-purple-200 dark:hover:border-purple-800"
									}`}
									onClick={() => toggleInterest(interest.id)}
								>
									<div className="flex items-center gap-3">
										<span className="text-2xl">{interest.icon}</span>
										<span className="font-medium">{interest.label}</span>
									</div>
								</Card>
							))}
						</div>
						{selectedInterests.length > 0 && (
							<p className="mt-4 text-center text-muted-foreground text-sm">
								{selectedInterests.length} interest{selectedInterests.length !== 1 ? "s" : ""} selected
							</p>
						)}
					</div>

					{/* AI Generation Notice */}
					{selectedGoals.length > 0 && selectedInterests.length > 0 && (
						<div className="mb-8 rounded-xl border-2 border-purple-200 bg-purple-50 p-6 dark:border-purple-800 dark:bg-purple-950/30">
							<div className="flex items-start gap-4">
								<Sparkles className="mt-1 h-6 w-6 shrink-0 text-purple-600 dark:text-purple-400" />
								<div>
									<h3 className="mb-2 font-semibold text-lg">AI-Powered Personalization</h3>
									<p className="text-muted-foreground text-sm">
										When you complete onboarding, our AI will analyze your selections and generate
										a personalized welcome message tailored specifically to your goals and interests.
										You'll also receive a beautiful email with your custom message!
									</p>
								</div>
							</div>
						</div>
					)}

					{/* Navigation */}
					<div className="flex items-center justify-between border-t pt-8">
						<Button
							variant="outline"
							onClick={() => router.push("/onboarding/step-1")}
							disabled={saveStepTwo.isPending}
						>
							<ChevronLeft className="mr-2 h-5 w-5" />
							Back
						</Button>
						<Button
							size="lg"
							onClick={handleComplete}
							disabled={
								selectedGoals.length === 0 ||
								selectedInterests.length === 0 ||
								saveStepTwo.isPending
							}
							className="group bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
						>
							{saveStepTwo.isPending ? (
								<>
									<Loader2 className="mr-2 h-5 w-5 animate-spin" />
									Generating AI Message...
								</>
							) : (
								<>
									Complete Onboarding
									<ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
								</>
							)}
						</Button>
					</div>
				</div>
			</div>
		</main>
	);
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, Mail, CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { api } from "~/trpc/react";

export default function OnboardingSuccess() {
	const [showMessage, setShowMessage] = useState(false);

	const { data: onboardingData, isLoading } = api.onboarding.getData.useQuery();

	useEffect(() => {
		// Trigger confetti animation
		const duration = 3000;
		const animationEnd = Date.now() + duration;

		const randomInRange = (min: number, max: number) => {
			return Math.random() * (max - min) + min;
		};

		const interval = setInterval(() => {
			const timeLeft = animationEnd - Date.now();

			if (timeLeft <= 0) {
				clearInterval(interval);
				return;
			}

			const particleCount = 50 * (timeLeft / duration);

			confetti({
				particleCount,
				spread: 70,
				origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
				colors: ["#9333ea", "#6366f1", "#a855f7", "#8b5cf6"],
			});
			confetti({
				particleCount,
				spread: 70,
				origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
				colors: ["#9333ea", "#6366f1", "#a855f7", "#8b5cf6"],
			});
		}, 250);

		// Show message after a delay
		setTimeout(() => setShowMessage(true), 500);

		return () => clearInterval(interval);
	}, []);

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

			{/* Main Content */}
			<div className="container relative mx-auto px-4 py-12">
				<div className="mx-auto max-w-3xl">
					{/* Success Animation */}
					<div className={`mb-8 text-center transition-all duration-700 ${showMessage ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
						<div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-green-500 to-emerald-500 shadow-2xl shadow-green-500/50">
							<CheckCircle2 className="h-12 w-12 text-white" />
						</div>

						<Badge className="mb-6 border-purple-200 bg-purple-100 text-purple-700 dark:border-purple-800 dark:bg-purple-900/50 dark:text-purple-300">
							<Sparkles className="mr-2 h-3 w-3" />
							Onboarding Complete!
						</Badge>

						<h1 className="mb-4 bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text font-bold text-5xl text-transparent dark:from-purple-400 dark:to-indigo-400 md:text-6xl">
							Welcome Aboard! 🎉
						</h1>

						<p className="text-muted-foreground text-xl">
							You're all set! We've sent a personalized welcome message to your email.
						</p>
					</div>

					{/* Email Notification */}
					<Card className="mb-8 border-2 border-purple-200 bg-card p-8 shadow-xl dark:border-purple-800">
						<div className="mb-6 flex items-center gap-4">
							<div className="rounded-full bg-purple-100 p-3 dark:bg-purple-900/50">
								<Mail className="h-6 w-6 text-purple-600 dark:text-purple-400" />
							</div>
							<div>
								<h2 className="font-semibold text-lg">Check Your Email</h2>
								<p className="text-muted-foreground text-sm">
									We've sent you a personalized welcome message
								</p>
							</div>
						</div>

						{isLoading ? (
							<div className="flex items-center justify-center py-8">
								<Loader2 className="h-8 w-8 animate-spin text-purple-600" />
							</div>
						) : onboardingData?.aiMessage ? (
							<div className="rounded-lg border bg-muted/50 p-6">
								<p className="mb-2 font-medium text-sm text-purple-600 dark:text-purple-400">
									Your Personalized AI Message:
								</p>
								<div className="whitespace-pre-line text-foreground leading-relaxed">
									{onboardingData.aiMessage}
								</div>
							</div>
						) : (
							<p className="text-center text-muted-foreground">Loading your message...</p>
						)}
					</Card>

					{/* What's Next */}
					<Card className="mb-8 bg-linear-to-br from-purple-50 to-indigo-50 p-8 dark:from-purple-950/30 dark:to-indigo-950/30">
						<h2 className="mb-6 font-bold text-2xl">What's Next?</h2>
						<div className="space-y-4">
							<div className="flex items-start gap-3">
								<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-600 font-semibold text-sm text-white">
									1
								</div>
								<div>
									<h3 className="mb-1 font-semibold">Explore Your Dashboard</h3>
									<p className="text-muted-foreground text-sm">
										Access personalized content based on your selections
									</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-600 font-semibold text-sm text-white">
									2
								</div>
								<div>
									<h3 className="mb-1 font-semibold">Connect with the Community</h3>
									<p className="text-muted-foreground text-sm">
										Join discussions and learn from others
									</p>
								</div>
							</div>
							<div className="flex items-start gap-3">
								<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-600 font-semibold text-sm text-white">
									3
								</div>
								<div>
									<h3 className="mb-1 font-semibold">Start Your First Project</h3>
									<p className="text-muted-foreground text-sm">
										Put your goals into action with guided resources
									</p>
								</div>
							</div>
						</div>
					</Card>

					{/* CTA Buttons */}
					<div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
						<Link href="/">
							<Button size="lg" className="group w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 sm:w-auto">
								Go to Dashboard
								<ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
							</Button>
						</Link>
						<Button size="lg" variant="outline" className="w-full sm:w-auto">
							View Profile
						</Button>
					</div>

					{/* Celebration Message */}
					<p className="mt-12 text-center text-muted-foreground text-sm">
						🎊 Congratulations on completing your onboarding! 🎊
					</p>
				</div>
			</div>
		</main>
	);
}

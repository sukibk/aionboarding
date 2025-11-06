import Link from "next/link";
import { Sparkles, Zap, Target, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import { auth } from "~/server/auth";
import { api } from "~/trpc/server";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";

export default async function Home() {
	const session = await auth();

	// If user is authenticated, check onboarding status
	if (session?.user) {
		const onboardingStatus = await api.onboarding.getStatus();

		// Redirect to onboarding if not completed
		if (!onboardingStatus.completed) {
			// This will be handled by middleware/client-side navigation
		}
	}

	return (
		<main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-100 dark:from-slate-950 dark:via-purple-950 dark:to-indigo-950">
			{/* Animated background elements */}
			<div className="pointer-events-none absolute inset-0">
				<div className="absolute left-1/4 top-20 h-96 w-96 animate-pulse rounded-full bg-purple-400/20 blur-3xl dark:bg-purple-600/10" />
				<div className="absolute bottom-20 right-1/4 h-96 w-96 animate-pulse rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/10" style={{ animationDelay: "1s" }} />
			</div>

			{/* Header */}
			<header className="container relative mx-auto px-4 py-6">
				<nav className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<Sparkles className="h-8 w-8 text-purple-600 dark:text-purple-400" />
						<span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text font-bold text-2xl text-transparent dark:from-purple-400 dark:to-indigo-400">
							AI Onboarding
						</span>
					</div>
					<div className="flex items-center gap-4">
						{session?.user ? (
							<>
								<span className="text-muted-foreground text-sm">
									Welcome, {session.user.name}
								</span>
								<Link href="/api/auth/signout">
									<Button variant="outline">Sign Out</Button>
								</Link>
							</>
						) : (
							<>
								<Link href="/api/auth/signin">
									<Button variant="ghost">Sign In</Button>
								</Link>
								<Link href="/api/auth/signin">
									<Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
										Get Started
									</Button>
								</Link>
							</>
						)}
					</div>
				</nav>
			</header>

			{/* Hero Section */}
			<section className="container relative mx-auto px-4 py-20 md:py-32">
				<div className="mx-auto max-w-4xl text-center">
					<Badge className="mb-6 border-purple-200 bg-purple-100 text-purple-700 dark:border-purple-800 dark:bg-purple-900/50 dark:text-purple-300">
						<Sparkles className="mr-2 h-3 w-3" />
						AI-Powered Personalization
					</Badge>

					<h1 className="mb-6 bg-gradient-to-r from-slate-900 via-purple-900 to-indigo-900 bg-clip-text font-extrabold text-5xl leading-tight tracking-tight text-transparent dark:from-slate-100 dark:via-purple-100 dark:to-indigo-100 md:text-7xl">
						Welcome to Your
						<br />
						<span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text dark:from-purple-400 dark:to-indigo-400">
							Personalized Journey
						</span>
					</h1>

					<p className="mb-10 mx-auto max-w-2xl text-slate-600 text-xl leading-relaxed dark:text-slate-300">
						Experience onboarding reimagined with AI. Get personalized recommendations,
						custom insights, and a tailored welcome message crafted just for you.
					</p>

					<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
						<Link href={session?.user ? "/onboarding/step-1" : "/api/auth/signin"}>
							<Button size="lg" className="group bg-gradient-to-r from-purple-600 to-indigo-600 px-8 hover:from-purple-700 hover:to-indigo-700">
								Start Your Journey
								<ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
							</Button>
						</Link>
						<Button size="lg" variant="outline" className="border-2">
							Learn More
						</Button>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className="container relative mx-auto px-4 py-20">
				<div className="mx-auto max-w-6xl">
					<div className="mb-16 text-center">
						<h2 className="mb-4 font-bold text-3xl md:text-4xl">
							Why Choose AI Onboarding?
						</h2>
						<p className="text-muted-foreground text-lg">
							Transform your onboarding experience with cutting-edge AI technology
						</p>
					</div>

					<div className="grid gap-8 md:grid-cols-3">
						{/* Feature 1 */}
						<div className="group relative overflow-hidden rounded-2xl border bg-card p-8 shadow-lg transition-all hover:shadow-2xl hover:shadow-purple-500/10">
							<div className="mb-4 inline-flex rounded-xl bg-purple-100 p-3 dark:bg-purple-900/50">
								<Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
							</div>
							<h3 className="mb-2 font-semibold text-xl">AI-Powered Insights</h3>
							<p className="text-muted-foreground">
								Get personalized recommendations based on your unique profile and goals using advanced AI algorithms.
							</p>
							<div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-purple-500/5 transition-transform group-hover:scale-150" />
						</div>

						{/* Feature 2 */}
						<div className="group relative overflow-hidden rounded-2xl border bg-card p-8 shadow-lg transition-all hover:shadow-2xl hover:shadow-indigo-500/10">
							<div className="mb-4 inline-flex rounded-xl bg-indigo-100 p-3 dark:bg-indigo-900/50">
								<Target className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
							</div>
							<h3 className="mb-2 font-semibold text-xl">Tailored Experience</h3>
							<p className="text-muted-foreground">
								Every step is customized to your role, experience level, and specific interests for maximum relevance.
							</p>
							<div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-indigo-500/5 transition-transform group-hover:scale-150" />
						</div>

						{/* Feature 3 */}
						<div className="group relative overflow-hidden rounded-2xl border bg-card p-8 shadow-lg transition-all hover:shadow-2xl hover:shadow-purple-500/10">
							<div className="mb-4 inline-flex rounded-xl bg-purple-100 p-3 dark:bg-purple-900/50">
								<TrendingUp className="h-6 w-6 text-purple-600 dark:text-purple-400" />
							</div>
							<h3 className="mb-2 font-semibold text-xl">Faster Onboarding</h3>
							<p className="text-muted-foreground">
								Complete your setup in minutes, not hours. Our streamlined process gets you productive faster.
							</p>
							<div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-purple-500/5 transition-transform group-hover:scale-150" />
						</div>
					</div>
				</div>
			</section>

			{/* Social Proof / Process Section */}
			<section className="container relative mx-auto px-4 py-20">
				<div className="mx-auto max-w-3xl rounded-3xl border bg-gradient-to-br from-purple-50 to-indigo-50 p-12 shadow-xl dark:from-purple-950/30 dark:to-indigo-950/30">
					<h2 className="mb-8 text-center font-bold text-3xl">How It Works</h2>
					<div className="space-y-6">
						{[
							{ step: "1", title: "Sign in with Google", desc: "Quick and secure authentication" },
							{ step: "2", title: "Tell us about yourself", desc: "Share your role, experience, and goals" },
							{ step: "3", title: "Get AI-powered insights", desc: "Receive a personalized welcome message" },
							{ step: "4", title: "Start your journey", desc: "Access your customized dashboard" },
						].map((item) => (
							<div key={item.step} className="flex items-start gap-4">
								<div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 font-bold text-white">
									{item.step}
								</div>
								<div>
									<h3 className="font-semibold text-lg">{item.title}</h3>
									<p className="text-muted-foreground">{item.desc}</p>
								</div>
								<CheckCircle2 className="ml-auto h-5 w-5 flex-shrink-0 text-green-500" />
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="container relative mx-auto px-4 py-20 pb-32">
				<div className="mx-auto max-w-4xl text-center">
					<h2 className="mb-6 font-bold text-4xl md:text-5xl">
						Ready to Get Started?
					</h2>
					<p className="mb-10 text-muted-foreground text-xl">
						Join thousands of users who have transformed their onboarding experience
					</p>
					<Link href={session?.user ? "/onboarding/step-1" : "/api/auth/signin"}>
						<Button size="lg" className="bg-gradient-to-r from-purple-600 to-indigo-600 px-12 text-lg hover:from-purple-700 hover:to-indigo-700">
							Begin Your Journey Now
						</Button>
					</Link>
				</div>
			</section>

			{/* Footer */}
			<footer className="border-t bg-card">
				<div className="container mx-auto px-4 py-8">
					<div className="flex flex-col items-center justify-between gap-4 md:flex-row">
						<div className="flex items-center gap-2">
							<Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
							<span className="text-muted-foreground text-sm">
								© 2025 AI Onboarding. All rights reserved.
							</span>
						</div>
						<div className="flex gap-6 text-muted-foreground text-sm">
							<Link href="#" className="hover:text-foreground transition-colors">
								Privacy
							</Link>
							<Link href="#" className="hover:text-foreground transition-colors">
								Terms
							</Link>
							<Link href="#" className="hover:text-foreground transition-colors">
								Contact
							</Link>
						</div>
					</div>
				</div>
			</footer>
		</main>
	);
}

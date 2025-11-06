"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Briefcase, GraduationCap, ChevronRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { Progress } from "~/components/ui/progress";
import { Badge } from "~/components/ui/badge";
import { api } from "~/trpc/react";
import { toast } from "sonner";

const roles = [
	{ id: "developer", label: "Developer", icon: "💻", desc: "Building software and applications" },
	{ id: "designer", label: "Designer", icon: "🎨", desc: "Creating visual experiences" },
	{ id: "product-manager", label: "Product Manager", icon: "📊", desc: "Driving product strategy" },
	{ id: "marketer", label: "Marketer", icon: "📢", desc: "Growing the business" },
	{ id: "founder", label: "Founder", icon: "🚀", desc: "Building a company" },
	{ id: "student", label: "Student", icon: "🎓", desc: "Learning and growing" },
	{ id: "other", label: "Other", icon: "✨", desc: "Something unique" },
];

const experiences = [
	{ id: "beginner", label: "Beginner", desc: "Just getting started", color: "bg-green-500" },
	{ id: "intermediate", label: "Intermediate", desc: "Have some experience", color: "bg-blue-500" },
	{ id: "advanced", label: "Advanced", desc: "Experienced professional", color: "bg-purple-500" },
	{ id: "expert", label: "Expert", desc: "Deep expertise", color: "bg-orange-500" },
];

export default function OnboardingStep1() {
	const router = useRouter();
	const [selectedRole, setSelectedRole] = useState<string | null>(null);
	const [selectedExperience, setSelectedExperience] = useState<string | null>(null);

	const saveStepOne = api.onboarding.saveStepOne.useMutation({
		onSuccess: () => {
			toast.success("Progress saved!");
			router.push("/onboarding/step-2");
		},
		onError: (error) => {
			toast.error(error.message || "Failed to save progress");
		},
	});

	const handleContinue = () => {
		if (!selectedRole || !selectedExperience) {
			toast.error("Please select both a role and experience level");
			return;
		}

		saveStepOne.mutate({
			role: selectedRole,
			experience: selectedExperience,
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
						<span className="text-muted-foreground">Step 1 of 2</span>
						<span className="font-medium">50% Complete</span>
					</div>
					<Progress value={50} className="h-2" />
				</div>
			</div>

			{/* Main Content */}
			<div className="container relative mx-auto px-4 py-8">
				<div className="mx-auto max-w-4xl">
					{/* Title Section */}
					<div className="mb-12 text-center">
						<Badge className="mb-4 border-purple-200 bg-purple-100 text-purple-700 dark:border-purple-800 dark:bg-purple-900/50 dark:text-purple-300">
							<Briefcase className="mr-2 h-3 w-3" />
							Tell Us About Yourself
						</Badge>
						<h1 className="mb-4 font-bold text-4xl md:text-5xl">
							Let's Get To Know You
						</h1>
						<p className="text-muted-foreground text-lg">
							Help us personalize your experience by sharing a bit about yourself
						</p>
					</div>

					{/* Role Selection */}
					<div className="mb-12">
						<h2 className="mb-6 flex items-center gap-2 font-semibold text-2xl">
							<Briefcase className="h-6 w-6 text-purple-600 dark:text-purple-400" />
							What's your role?
						</h2>
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{roles.map((role) => (
								<Card
									key={role.id}
									className={`group cursor-pointer border-2 p-6 transition-all hover:shadow-lg ${
										selectedRole === role.id
											? "border-purple-500 bg-purple-50 shadow-lg dark:bg-purple-950/50"
											: "hover:border-purple-200 dark:hover:border-purple-800"
									}`}
									onClick={() => setSelectedRole(role.id)}
								>
									<div className="mb-3 text-4xl">{role.icon}</div>
									<h3 className="mb-1 font-semibold text-lg">{role.label}</h3>
									<p className="text-muted-foreground text-sm">{role.desc}</p>
								</Card>
							))}
						</div>
					</div>

					{/* Experience Level */}
					<div className="mb-12">
						<h2 className="mb-6 flex items-center gap-2 font-semibold text-2xl">
							<GraduationCap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
							What's your experience level?
						</h2>
						<div className="grid gap-4 sm:grid-cols-2">
							{experiences.map((exp) => (
								<Card
									key={exp.id}
									className={`group cursor-pointer border-2 p-6 transition-all hover:shadow-lg ${
										selectedExperience === exp.id
											? "border-purple-500 bg-purple-50 shadow-lg dark:bg-purple-950/50"
											: "hover:border-purple-200 dark:hover:border-purple-800"
									}`}
									onClick={() => setSelectedExperience(exp.id)}
								>
									<div className="flex items-start gap-4">
										<div className={`mt-1 h-3 w-3 rounded-full ${exp.color}`} />
										<div>
											<h3 className="mb-1 font-semibold text-lg">{exp.label}</h3>
											<p className="text-muted-foreground text-sm">{exp.desc}</p>
										</div>
									</div>
								</Card>
							))}
						</div>
					</div>

					{/* Navigation */}
					<div className="flex items-center justify-between border-t pt-8">
						<Button
							variant="outline"
							onClick={() => router.push("/")}
						>
							Back
						</Button>
						<Button
							size="lg"
							onClick={handleContinue}
							disabled={!selectedRole || !selectedExperience || saveStepOne.isPending}
							className="group bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
						>
							{saveStepOne.isPending ? "Saving..." : "Continue"}
							<ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
						</Button>
					</div>
				</div>
			</div>
		</main>
	);
}

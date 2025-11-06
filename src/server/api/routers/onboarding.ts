import { z } from 'zod';
import { createTRPCRouter, protectedProcedure } from '~/server/api/trpc';
import { generateWelcomeMessage } from '~/lib/openai';
import { sendWelcomeEmail } from '~/lib/resend';

export const onboardingRouter = createTRPCRouter({
  // Get user's onboarding status
  getStatus: protectedProcedure.query(async ({ ctx }) => {
    const onboarding = await ctx.db.onboarding.findUnique({
      where: { userId: ctx.session.user.id },
    });

    return {
      exists: !!onboarding,
      completed: onboarding?.completed ?? false,
      data: onboarding,
    };
  }),

  // Save Step 1 data (role and experience)
  saveStepOne: protectedProcedure
    .input(
      z.object({
        role: z.string().min(1, 'Please select a role'),
        experience: z.string().min(1, 'Please select your experience level'),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const onboarding = await ctx.db.onboarding.upsert({
        where: { userId: ctx.session.user.id },
        create: {
          userId: ctx.session.user.id,
          role: input.role,
          experience: input.experience,
        },
        update: {
          role: input.role,
          experience: input.experience,
        },
      });

      return onboarding;
    }),

  // Save Step 2 data and complete onboarding
  saveStepTwo: protectedProcedure
    .input(
      z.object({
        goals: z.array(z.string()).min(1, 'Please select at least one goal'),
        interests: z.array(z.string()).min(1, 'Please select at least one interest'),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Get existing onboarding data
      const existing = await ctx.db.onboarding.findUnique({
        where: { userId: ctx.session.user.id },
      });

      // Generate AI welcome message
      const aiMessage = await generateWelcomeMessage({
        role: existing?.role ?? undefined,
        experience: existing?.experience ?? undefined,
        goals: input.goals,
        interests: input.interests,
      });

      // Update onboarding with step 2 data and AI message
      const onboarding = await ctx.db.onboarding.update({
        where: { userId: ctx.session.user.id },
        data: {
          goals: input.goals,
          interests: input.interests,
          aiMessage,
          completed: true,
        },
      });

      // Send welcome email
      if (ctx.session.user.email) {
        await sendWelcomeEmail({
          to: ctx.session.user.email,
          userName: ctx.session.user.name ?? 'there',
          message: aiMessage,
        });
      }

      return onboarding;
    }),

  // Get complete onboarding data
  getData: protectedProcedure.query(async ({ ctx }) => {
    const onboarding = await ctx.db.onboarding.findUnique({
      where: { userId: ctx.session.user.id },
    });

    return onboarding;
  }),
});

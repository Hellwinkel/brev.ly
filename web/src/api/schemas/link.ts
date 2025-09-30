import z from 'zod'

export const linkSchema = z.object({
	userId: z.uuid(),
	linkId: z.uuid(),
	originalUrl: z.url(),
	shortSlug: z.string().min(3).max(30),
	accessCount: z.number().min(0),
	createdAt: z.coerce.date()
})

export const linksListSchema = z.array(linkSchema)

export const exportUserLinksSchema = z.object({
	url: z.url()
})

export type Link = z.infer<typeof linkSchema>

export type InvitationAccess = { name: string; code: string }

export type FamilyInvitation = {
  family: string
  guest: { id: string; name: string }
  members: Array<{ id: string; name: string; confirmed: boolean; confirmedBy?: string }>
}

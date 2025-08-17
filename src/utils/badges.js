function computeBadge(lead, today) {
  if (!lead || !lead.nextFollowUp) return null;
  if (lead.status === 'Won' || lead.status === 'Lost') return null;
  if (lead.nextFollowUp === today) return 'Today';
  if (lead.nextFollowUp < today) return 'Overdue';
  return null;
}
module.exports = { computeBadge };

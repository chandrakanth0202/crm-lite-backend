const VALID_STATUSES = ['New','Contacted','Negotiating','Won','Lost'];

function isValidStatus(s){ return VALID_STATUSES.includes(s); }

function toNullableYMD(v){
  if (v === undefined || v === null || v === '') return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new Error('nextFollowUp must be YYYY-MM-DD');
  return v;
}

module.exports = { VALID_STATUSES, isValidStatus, toNullableYMD };

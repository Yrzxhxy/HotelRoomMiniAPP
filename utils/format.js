/**
 * 格式化脱敏手机号
 * @param {string} phone 手机号
 * @returns {string} 脱敏后的手机号
 */
export const maskPhone = (phone) => {
  if (!phone || phone.length !== 11) return phone;
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
};

/**
 * 格式化脱敏身份证号
 * @param {string} idCard 身份证号
 * @returns {string} 脱敏后的身份证号
 */
export const maskIdCard = (idCard) => {
  if (!idCard) return '';
  const len = idCard.length;
  if (len < 10) return idCard;
  // 保持前6位和后4位，中间脱敏
  const prefix = idCard.substring(0, 6);
  const suffix = idCard.substring(len - 4);
  const mask = '*'.repeat(len - 10);
  return `${prefix}${mask}${suffix}`;
};

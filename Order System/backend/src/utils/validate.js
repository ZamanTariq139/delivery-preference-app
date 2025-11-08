const DELIVERY_TYPES = ['IN_STORE', 'DELIVERY', 'CURBSIDE'];

function isFutureDate(datetime) {
  if (!datetime) return false;
  const date = new Date(datetime);
  return date > new Date();
}

function validateOrder(data) {
  const errors = [];

  if (!data.deliveryType) {
    errors.push('deliveryType is required');
  } else if (!DELIVERY_TYPES.includes(data.deliveryType)) {
    errors.push('deliveryType must be one of: IN_STORE, DELIVERY, CURBSIDE');
  }

  if (data.deliveryType === 'DELIVERY') {
    if (!data.address || data.address.trim() === '') {
      errors.push('address is required for DELIVERY type');
    }
    if (!data.datetime) {
      errors.push('datetime is required for DELIVERY type');
    } else if (!isFutureDate(data.datetime)) {
      errors.push('datetime must be in the future');
    }
  }

  if (data.deliveryType === 'CURBSIDE') {
    if (!data.location || data.location.trim() === '') {
      errors.push('location is required for CURBSIDE type');
    }
    if (!data.datetime) {
      errors.push('datetime is required for CURBSIDE type');
    } else if (!isFutureDate(data.datetime)) {
      errors.push('datetime must be in the future');
    }
  }

  return errors.length > 0 ? errors : null;
}

export { validateOrder, isFutureDate };

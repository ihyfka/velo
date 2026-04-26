export const formatDate = (dateStr) => {
  const createdDate = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - createdDate) / 1000);

  if (diff < 3600) {
    return `${Math.max(0, Math.floor(diff / 60))}min`;
  } else if (diff < 86400) {
    return `${Math.floor(diff / 3600)}h`;
  } else if (diff < 604800) {
    return `${Math.floor(diff / 86400)}d`;
  } else {
    const month = createdDate.toLocaleString("default", { month: "short" });
    const day = createdDate.getDate();
    if (createdDate.getFullYear() === now.getFullYear()) {
      return `${month} ${day}`;
    }
    return `${month} ${day}, ${createdDate.getFullYear()}`;
  }
};

